"use client";

import { create } from "zustand";
import {
  DEFAULT_LINKS,
  DEFAULT_PROFILE,
  type LinkItem,
  type ProfileData,
} from "@/data/links";
import {
  validateLinkTitle,
  validateYoutubePlaylistUrl,
} from "@/lib/youtube";

export type ViewMode = "owner" | "visitor";

export interface AddLinkErrors {
  title?: string;
  url?: string;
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
  setViewMode: (mode: ViewMode) => void;
  addPlaylistLink: (
    rawTitle: string,
    rawUrl: string,
    options?: AddLinkOptions
  ) => AddLinkResult;
}

/**
 * 마이링크 로컬 상태 스토어 (메모리/RAM 전용)
 * - 이번 실습에서는 Firebase/localStorage 없이 브라우저 메모리에만 저장합니다.
 * - 페이지를 새로고침하거나 탭을 닫으면 DEFAULT_LINKS 초기 상태로 돌아갑니다.
 */
export const useLinkStore = create<LinkStoreState>((set, get) => ({
  profile: DEFAULT_PROFILE,
  links: DEFAULT_LINKS,
  viewMode: "owner",

  setViewMode: (mode) => set({ viewMode: mode }),

  addPlaylistLink: (rawTitle, rawUrl, options) => {
    const { links } = get();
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

    const idSuffix = urlValidation.playlistId ?? "link";
    const newLink: LinkItem = {
      id: `link-${idSuffix}-${Date.now()}`,
      title: titleValidation.trimmedTitle,
      url: urlValidation.normalizedUrl,
      createdAt: new Date().toISOString(),
    };

    set({ links: [...links, newLink] });
    return { ok: true };
  },
}));
