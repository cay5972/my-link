"use client";

import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { create } from "zustand";
import {
  DEFAULT_LINKS,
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

interface LinkStoreState {
  profile: ProfileData;
  links: LinkItem[];
  viewMode: ViewMode;
  isSaving: boolean;
  setViewMode: (mode: ViewMode) => void;
  addPlaylistLink: (
    rawTitle: string,
    rawUrl: string,
    options?: AddLinkOptions
  ) => Promise<AddLinkResult>;
}

const ANONYMOUS_LINKS_COLLECTION = collection(db, "users", "anonymous", "links");

/**
 * 마이링크 상태 스토어
 * - 링크 추가 시 Cloud Firestore(`users/anonymous/links`)에 저장합니다.
 * - 저장 필드: title, url, createdAt(serverTimestamp), updatedAt(serverTimestamp)
 */
export const useLinkStore = create<LinkStoreState>((set, get) => ({
  profile: DEFAULT_PROFILE,
  links: DEFAULT_LINKS,
  viewMode: "owner",
  isSaving: false,

  setViewMode: (mode) => set({ viewMode: mode }),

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
        links: [...state.links, newLink],
        isSaving: false,
      }));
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
}));
