"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { create } from "zustand";
import {
  DEFAULT_PROFILE,
  type LinkItem,
  type ProfileData,
} from "@/data/links";
import { db } from "@/lib/firebase";
import {
  validateLinkTitle,
  validateYoutubePlaylistUrl,
} from "@/lib/youtube";

export type ViewMode = "owner" | "visitor";

export interface AddLinkErrors {
  title?: string;
  url?: string;
  form?: string;
}

interface AddLinkOptions {
  allowNonPlaylist?: boolean;
}

interface AddLinkResult {
  ok: boolean;
  errors?: AddLinkErrors;
  needsConfirmation?: boolean;
  warning?: string;
}

interface DeleteLinkResult {
  ok: boolean;
  error?: string;
}

interface LinkStoreState {
  profile: ProfileData;
  links: LinkItem[];
  viewMode: ViewMode;
  isLoading: boolean;
  isRefreshing: boolean;
  hasLoaded: boolean;
  loadError: string | null;
  isSaving: boolean;
  setViewMode: (mode: ViewMode) => void;
  fetchLinks: (options?: { isRefresh?: boolean }) => Promise<void>;
  addPlaylistLink: (
    rawTitle: string,
    rawUrl: string,
    options?: AddLinkOptions
  ) => Promise<AddLinkResult>;
  updatePlaylistLink: (
    id: string,
    rawTitle: string,
    rawUrl: string,
    options?: AddLinkOptions
  ) => Promise<AddLinkResult>;
  deletePlaylistLink: (id: string) => Promise<DeleteLinkResult>;
}

const ANONYMOUS_LINKS_COLLECTION = collection(db, "users", "anonymous", "links");

/**
 * 마이링크 상태 스토어
 * - 페이지 로드 시 Cloud Firestore(`users/anonymous/links`)에서 createdAt 최신순으로 불러옵니다.
 * - 링크 추가 시 Cloud Firestore(`users/anonymous/links`)에 저장 후 목록을 갱신합니다.
 * - 저장 필드: title, url, createdAt(serverTimestamp), updatedAt(serverTimestamp)
 */
export const useLinkStore = create<LinkStoreState>((set, get) => ({
  profile: DEFAULT_PROFILE,
  links: [],
  viewMode: "owner",
  isLoading: false,
  isRefreshing: false,
  hasLoaded: false,
  loadError: null,
  isSaving: false,

  setViewMode: (mode) => set({ viewMode: mode }),

  fetchLinks: async (options) => {
    const isRefresh = options?.isRefresh ?? get().hasLoaded;
    set(
      isRefresh
        ? { isRefreshing: true, loadError: null }
        : { isLoading: true, loadError: null }
    );

    try {
      const linksQuery = query(
        ANONYMOUS_LINKS_COLLECTION,
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(linksQuery);
      const loadedLinks: LinkItem[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        const createdAt =
          data.createdAt instanceof Timestamp
            ? data.createdAt.toDate().toISOString()
            : typeof data.createdAt === "string"
              ? data.createdAt
              : "";

        return {
          id: doc.id,
          title: typeof data.title === "string" ? data.title : "",
          url: typeof data.url === "string" ? data.url : "",
          createdAt,
        };
      });

      set({
        links: loadedLinks,
        isLoading: false,
        isRefreshing: false,
        hasLoaded: true,
        loadError: null,
      });
    } catch {
      if (isRefresh) {
        set({ isRefreshing: false });
      } else {
        set({
          isLoading: false,
          hasLoaded: true,
          loadError: "링크 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
        });
      }
    }
  },

  addPlaylistLink: async (rawTitle, rawUrl, options) => {
    const { links, isSaving } = get();
    if (isSaving) {
      return { ok: false };
    }

    const titleValidation = validateLinkTitle(
      rawTitle,
      links.map((item) => item.title)
    );
    const urlValidation = validateYoutubePlaylistUrl(
      rawUrl,
      links.map((item) => item.url)
    );

    const errors: AddLinkErrors = {};
    if (!titleValidation.ok) {
      errors.title = titleValidation.error;
    }
    if (!urlValidation.ok) {
      errors.url = urlValidation.error;
    }

    if (!titleValidation.ok || !urlValidation.ok) {
      return { ok: false, errors };
    }

    if (!options?.allowNonPlaylist && urlValidation.warning) {
      return {
        ok: false,
        needsConfirmation: true,
        warning: urlValidation.warning,
      };
    }

    set({ isSaving: true });
    try {
      const docRef = await addDoc(ANONYMOUS_LINKS_COLLECTION, {
        title: titleValidation.trimmedTitle,
        url: urlValidation.normalizedUrl,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const newLink: LinkItem = {
        id: docRef.id,
        title: titleValidation.trimmedTitle,
        url: urlValidation.normalizedUrl,
        createdAt: new Date().toISOString(),
      };

      set((state) => ({
        links: [newLink, ...state.links],
        isSaving: false,
      }));
      void get().fetchLinks({ isRefresh: true });
      return { ok: true };
    } catch {
      set({ isSaving: false });
      return {
        ok: false,
        errors: {
          form: "Firestore에 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.",
        },
      };
    }
  },

  updatePlaylistLink: async (id, rawTitle, rawUrl, options) => {
    const { links, isSaving } = get();
    if (isSaving) {
      return { ok: false };
    }

    const otherLinks = links.filter((item) => item.id !== id);
    const titleValidation = validateLinkTitle(
      rawTitle,
      otherLinks.map((item) => item.title)
    );
    const urlValidation = validateYoutubePlaylistUrl(
      rawUrl,
      otherLinks.map((item) => item.url)
    );

    const errors: AddLinkErrors = {};
    if (!titleValidation.ok) {
      errors.title = titleValidation.error;
    }
    if (!urlValidation.ok) {
      errors.url = urlValidation.error;
    }

    if (!titleValidation.ok || !urlValidation.ok) {
      return { ok: false, errors };
    }

    if (!options?.allowNonPlaylist && urlValidation.warning) {
      return {
        ok: false,
        needsConfirmation: true,
        warning: urlValidation.warning,
      };
    }

    set({ isSaving: true });
    try {
      await updateDoc(doc(ANONYMOUS_LINKS_COLLECTION, id), {
        title: titleValidation.trimmedTitle,
        url: urlValidation.normalizedUrl,
        updatedAt: serverTimestamp(),
      });

      set((state) => ({
        links: state.links.map((item) =>
          item.id === id
            ? {
                ...item,
                title: titleValidation.trimmedTitle,
                url: urlValidation.normalizedUrl,
              }
            : item
        ),
        isSaving: false,
      }));
      void get().fetchLinks({ isRefresh: true });
      return { ok: true };
    } catch {
      set({ isSaving: false });
      return {
        ok: false,
        errors: {
          form: "Firestore에서 수정하지 못했습니다. 잠시 후 다시 시도해 주세요.",
        },
      };
    }
  },

  deletePlaylistLink: async (id) => {
    const { isSaving } = get();
    if (isSaving) {
      return { ok: false };
    }

    set({ isSaving: true });
    try {
      await deleteDoc(doc(ANONYMOUS_LINKS_COLLECTION, id));

      set((state) => ({
        links: state.links.filter((item) => item.id !== id),
        isSaving: false,
      }));
      void get().fetchLinks({ isRefresh: true });
      return { ok: true };
    } catch {
      set({ isSaving: false });
      return {
        ok: false,
        error: "Firestore에서 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      };
    }
  },
}));
