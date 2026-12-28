export const MAX_TITLE_LENGTH = 50;

export const EMPTY_TITLE_MESSAGE = "제목을 입력해 주세요";
export const MAX_TITLE_MESSAGE = `제목은 ${MAX_TITLE_LENGTH}자 이하로 입력해 주세요`;
export const DUPLICATE_TITLE_MESSAGE = "이미 같은 제목의 링크가 있습니다";

export const EMPTY_URL_MESSAGE = "주소를 입력해 주세요";
export const INVALID_URL_FORMAT_MESSAGE =
  "올바른 웹 주소(https://...)를 입력해 주세요";
export const NON_PLAYLIST_CONFIRM_MESSAGE =
  "재생목록 링크가 아닙니다. 이대로 진행하시겠습니까?";
export const NON_YOUTUBE_CONFIRM_MESSAGE =
  "유튜브 재생목록 링크가 아닙니다. 이대로 진행하시겠습니까?";
export const DUPLICATE_PLAYLIST_MESSAGE = "이미 추가된 재생목록입니다";
export const DUPLICATE_LINK_MESSAGE = "이미 추가된 링크입니다";

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
]);

/**
 * URL 문자열에서 유튜브 재생목록 ID(`list` 쿼리 파라미터)를 추출합니다.
 * 유효한 유튜브 재생목록 URL이 아니면 null을 반환합니다.
 */
export function extractYoutubePlaylistId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return null;
  }

  if (!YOUTUBE_HOSTS.has(parsed.hostname.toLowerCase())) {
    return null;
  }

  const listId = parsed.searchParams.get("list")?.trim();
  if (!listId) {
    return null;
  }

  return listId;
}

/**
 * 링크 제목을 검증합니다.
 */
export function validateLinkTitle(
  rawTitle: string,
  existingTitles: string[]
): { ok: true; trimmedTitle: string } | { ok: false; error: string } {
  const trimmedTitle = rawTitle.trim();

  if (!trimmedTitle) {
    return { ok: false, error: EMPTY_TITLE_MESSAGE };
  }

  if (trimmedTitle.length > MAX_TITLE_LENGTH) {
    return { ok: false, error: MAX_TITLE_MESSAGE };
  }

  const normalized = trimmedTitle.toLowerCase();
  const isDuplicate = existingTitles.some(
    (title) => title.trim().toLowerCase() === normalized
  );

  if (isDuplicate) {
    return { ok: false, error: DUPLICATE_TITLE_MESSAGE };
  }

  return { ok: true, trimmedTitle };
}

export type ValidateUrlResult =
  | {
      ok: true;
      normalizedUrl: string;
      isPlaylist: boolean;
      playlistId?: string;
      warning?: string;
    }
  | { ok: false; error: string };

/**
 * 사용자가 입력한 URL을 검증합니다.
 * - 재생목록 링크: 바로 허용 (`isPlaylist: true`)
 * - 단편 유튜브 영상/일반 웹 주소: 확인 경고와 함께 허용 (`isPlaylist: false`, `warning`)
 * - 빈 값/잘못된 형식/중복 주소: 오류 반환 (`ok: false`)
 */
export function validateYoutubePlaylistUrl(
  rawUrl: string,
  existingUrls: string[]
): ValidateUrlResult {
  const trimmed = rawUrl.trim();

  if (!trimmed) {
    return { ok: false, error: EMPTY_URL_MESSAGE };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: INVALID_URL_FORMAT_MESSAGE };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { ok: false, error: INVALID_URL_FORMAT_MESSAGE };
  }

  const isYoutubeHost = YOUTUBE_HOSTS.has(parsed.hostname.toLowerCase());
  const playlistId = isYoutubeHost
    ? parsed.searchParams.get("list")?.trim() || undefined
    : undefined;

  if (playlistId) {
    const existingIds = new Set(
      existingUrls
        .map((url) => extractYoutubePlaylistId(url))
        .filter((id): id is string => Boolean(id))
    );

    if (existingIds.has(playlistId)) {
      return { ok: false, error: DUPLICATE_PLAYLIST_MESSAGE };
    }

    return {
      ok: true,
      normalizedUrl: `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`,
      isPlaylist: true,
      playlistId,
    };
  }

  const normalizedUrl = parsed.toString();
  const isDuplicateUrl = existingUrls.some(
    (url) => url.trim() === normalizedUrl
  );

  if (isDuplicateUrl) {
    return { ok: false, error: DUPLICATE_LINK_MESSAGE };
  }

  return {
    ok: true,
    normalizedUrl,
    isPlaylist: false,
    warning: isYoutubeHost
      ? NON_PLAYLIST_CONFIRM_MESSAGE
      : NON_YOUTUBE_CONFIRM_MESSAGE,
  };
}
