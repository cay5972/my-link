export const INVALID_PLAYLIST_MESSAGE = "유튜브 재생목록 링크를 넣어 주세요";
export const DUPLICATE_PLAYLIST_MESSAGE = "이미 추가된 재생목록입니다";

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
 * 사용자가 입력한 URL을 검증하고 정규화된 재생목록 URL을 반환합니다.
 */
export function validateYoutubePlaylistUrl(
  rawUrl: string,
  existingUrls: string[]
): { ok: true; normalizedUrl: string; playlistId: string } | { ok: false; error: string } {
  const trimmed = rawUrl.trim();
  const playlistId = extractYoutubePlaylistId(trimmed);

  if (!playlistId) {
    return { ok: false, error: INVALID_PLAYLIST_MESSAGE };
  }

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
    playlistId,
  };
}
