"use client";

import { create } from "zustand";
import {
  DEFAULT_LINKS,
  DEFAULT_PROFILE,
  type LinkItem,
  type ProfileData,
} from "@/data/links";
import { validateYoutubePlaylistUrl } from "@/lib/youtube";

export type ViewMode = "owner" | "visitor";

export interface AddLinkErrors {
  title?: string;
  url?: string;
}

interface AddLinkResult {
  ok: boolean;
  errors?: AddLinkErrors;
}

interface LinkStoreState {
  profile: ProfileData;
  links: LinkItem[];
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  addPlaylistLink: (rawTitle: string, rawUrl: string) => AddLinkResult;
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

  addPlaylistLink: (rawTitle, rawUrl) => {
    const { links } = get();
    const trimmedTitle = rawTitle.trim();
    const validation = validateYoutubePlaylistUrl(
      rawUrl,
      links.map((item) => item.url)
    );

    const errors: AddLinkErrors = {};
    if (!trimmedTitle) {
      errors.title = "제목을 입력해 주세요";
    }
    if (!validation.ok) {
      errors.url = validation.error;
    }

    if (errors.title || errors.url || !validation.ok) {
      return { ok: false, errors };
    }

    const newLink: LinkItem = {
      id: `link-playlist-${validation.playlistId}-${Date.now()}`,
      title: trimmedTitle,
      url: validation.normalizedUrl,
      createdAt: new Date().toISOString(),
    };

    set({ links: [...links, newLink] });
    return { ok: true };
  },
}));
