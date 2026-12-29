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
import { toast } from "sonner";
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
  userId: string | null;
  profile: ProfileData;
  links: LinkItem[];
  viewMode: ViewMode;
  isLoading: boolean;
  isRefreshing: boolean;
  hasLoaded: boolean;
  loadError: string | null;
  isSaving: boolean;
  setUserId: (uid: string | null) => void;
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

function getUserLinksCollection(uid: string) {
  return collection(db, "users", uid, "links");
}

/**
 * 마이링크 상태 스토어
 * - 로그인한 사용자의 Cloud Firestore(`users/{user.uid}/links`)에서 createdAt 최신순으로 불러옵니다.
 * - 링크 추가/수정/삭제 시 `users/{user.uid}/links`에 반영 후 목록을 갱신합니다.
 * - 저장 필드: title, url, createdAt(serverTimestamp), updatedAt(serverTimestamp)
 */
export const useLinkStore = create<LinkStoreState>((set, get) => ({
  userId: null,
  profile: DEFAULT_PROFILE,
  links: [],
  viewMode: "owner",
  isLoading: false,
  isRefreshing: false,
  hasLoaded: false,
  loadError: null,
  isSaving: false,

  setUserId: (uid) => {
    const prevUid = get().userId;
    if (prevUid === uid) {
      return;
    }

    if (!uid) {
      set({
        userId: null,
        links: [],
        isLoading: false,
        isRefreshing: false,
        hasLoaded: false,
        loadError: null,
        isSaving: false,
      });
      return;
    }

    set({
      userId: uid,
      links: [],
      isLoading: false,
      isRefreshing: false,
      hasLoaded: false,
      loadError: null,
      isSaving: false,
    });
  },

  setViewMode: (mode) => set({ viewMode: mode }),

  fetchLinks: async (options) => {
    const uid = get().userId;
    if (!uid) {
      set({
        links: [],
        isLoading: false,
        isRefreshing: false,
        hasLoaded: false,
        loadError: null,
      });
      return;
    }

    const isRefresh = options?.isRefresh ?? get().hasLoaded;
    set(
      isRefresh
        ? { isRefreshing: true, loadError: null }
        : { isLoading: true, loadError: null }
    );

    try {
      const linksCollection = getUserLinksCollection(uid);
      const linksQuery = query(linksCollection, orderBy("createdAt", "desc"));
      const snapshot = await getDocs(linksQuery);

      // 비동기 조회 중 로그아웃되거나 계정이 바뀐 경우 이전 결과를 버립니다.
      if (get().userId !== uid) {
        return;
      }

      const loadedLinks: LinkItem[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        const createdAt =
          data.createdAt instanceof Timestamp
            ? data.createdAt.toDate().toISOString()
            : typeof data.createdAt === "string"
              ? data.createdAt
              : "";
        const updatedAt =
          data.updatedAt instanceof Timestamp
            ? data.updatedAt.toDate().toISOString()
            : typeof data.updatedAt === "string"
              ? data.updatedAt
              : undefined;

        return {
          id: doc.id,
          title: typeof data.title === "string" ? data.title : "",
          url: typeof data.url === "string" ? data.url : "",
          createdAt,
          updatedAt,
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
      if (get().userId !== uid) {
        return;
      }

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
    const { userId, links, isSaving } = get();
    if (!userId) {
      return {
        ok: false,
        errors: {
          form: "로그인 후 링크를 추가할 수 있습니다.",
        },
      };
    }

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
      const linksCollection = getUserLinksCollection(userId);
      const docRef = await addDoc(linksCollection, {
        title: titleValidation.trimmedTitle,
        url: urlValidation.normalizedUrl,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      if (get().userId !== userId) {
        return { ok: false };
      }

      const now = new Date().toISOString();
      const newLink: LinkItem = {
        id: docRef.id,
        title: titleValidation.trimmedTitle,
        url: urlValidation.normalizedUrl,
        createdAt: now,
        updatedAt: now,
      };

      set((state) => ({
        links: [newLink, ...state.links],
        isSaving: false,
      }));
      toast.success("링크가 추가되었습니다.");
      void get().fetchLinks({ isRefresh: true });
      return { ok: true };
    } catch {
      const message = "Firestore에 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.";
      set({ isSaving: false });
      toast.error(message);
      return {
        ok: false,
        errors: {
          form: message,
        },
      };
    }
  },

  updatePlaylistLink: async (id, rawTitle, rawUrl, options) => {
    const { userId, links, isSaving } = get();
    if (!userId) {
      return {
        ok: false,
        errors: {
          form: "로그인 후 링크를 수정할 수 있습니다.",
        },
      };
    }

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
      const linksCollection = getUserLinksCollection(userId);
      await updateDoc(doc(linksCollection, id), {
        title: titleValidation.trimmedTitle,
        url: urlValidation.normalizedUrl,
        updatedAt: serverTimestamp(),
      });

      if (get().userId !== userId) {
        return { ok: false };
      }

      const now = new Date().toISOString();
      set((state) => ({
        links: state.links.map((item) =>
          item.id === id
            ? {
                ...item,
                title: titleValidation.trimmedTitle,
                url: urlValidation.normalizedUrl,
                updatedAt: now,
              }
            : item
        ),
        isSaving: false,
      }));
      toast.success("링크가 수정되었습니다.");
      void get().fetchLinks({ isRefresh: true });
      return { ok: true };
    } catch {
      const message = "Firestore에서 수정하지 못했습니다. 잠시 후 다시 시도해 주세요.";
      set({ isSaving: false });
      toast.error(message);
      return {
        ok: false,
        errors: {
          form: message,
        },
      };
    }
  },

  deletePlaylistLink: async (id) => {
    const { userId, isSaving } = get();
    if (!userId) {
      return {
        ok: false,
        error: "로그인 후 링크를 삭제할 수 있습니다.",
      };
    }

    if (isSaving) {
      return { ok: false };
    }

    set({ isSaving: true });
    try {
      const linksCollection = getUserLinksCollection(userId);
      await deleteDoc(doc(linksCollection, id));

      if (get().userId !== userId) {
        return { ok: false };
      }

      set((state) => ({
        links: state.links.filter((item) => item.id !== id),
        isSaving: false,
      }));
      toast.success("링크가 삭제되었습니다.");
      void get().fetchLinks({ isRefresh: true });
      return { ok: true };
    } catch {
      const message = "Firestore에서 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.";
      set({ isSaving: false });
      toast.error(message);
      return {
        ok: false,
        error: message,
      };
    }
  },
}));
