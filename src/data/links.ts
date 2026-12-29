/**
 * 마이링크 1단계 프로필 페이지용 시연·더미 데이터
 * - PRD 기준: 유튜브 재생목록 링크 중심, 통계/분류/외부 API 항목 제외
 * - URL은 실제 재생목록 주소 형식(youtube.com/playlist?list=...)을 따르는 더미 값입니다.
 */

export interface ProfileData {
  name: string;
  bio: string;
  avatarText: string;
}

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  createdAt: string;
  updatedAt?: string;
}

/** PRD 시연용 기본 프로필 */
export const DEFAULT_PROFILE: ProfileData = {
  name: "수학 노트",
  bio: "공부하며 찾은 강의를 모읍니다.",
  avatarText: "수",
};

/** 초기 진입 시 표시할 기본 링크 (PRD 4.1 기준 2개) */
export const DEFAULT_LINKS: LinkItem[] = [
  {
    id: "link-analysis-01",
    title: "기초해석학 강의",
    url: "https://www.youtube.com/playlist?list=PL_DUMMY_ANALYSIS_01",
    createdAt: "2026-12-01T09:00:00.000Z",
  },
  {
    id: "link-linear-algebra-02",
    title: "선형대수학 강의",
    url: "https://www.youtube.com/playlist?list=PL_DUMMY_LINEAR_ALGEBRA_02",
    createdAt: "2026-12-02T09:00:00.000Z",
  },
];

export type SocialPlatform = "github" | "instagram" | "youtube" | "email";

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  platform: SocialPlatform;
}

/** 메인 페이지용 더미 소셜 미디어 링크 */
export const DUMMY_SOCIAL_LINKS: SocialLink[] = [
  {
    id: "social-github",
    label: "GitHub",
    href: "https://github.com/cay5972",
    platform: "github",
  },
  {
    id: "social-instagram",
    label: "Instagram",
    href: "https://www.instagram.com/cay5972_dummy",
    platform: "instagram",
  },
  {
    id: "social-youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@cay5972_dummy",
    platform: "youtube",
  },
  {
    id: "social-email",
    label: "Email",
    href: "mailto:cay5972@example.com",
    platform: "email",
  },
];

/** 목록 UI 테스트 및 시연 확장에 사용할 전체 더미 링크 */
export const DUMMY_LINKS: LinkItem[] = [
  ...DEFAULT_LINKS,
  {
    id: "link-calculus-03",
    title: "미적분학 강의",
    url: "https://www.youtube.com/playlist?list=PL_DUMMY_CALCULUS_03",
    createdAt: "2026-12-05T10:30:00.000Z",
  },
  {
    id: "link-probability-04",
    title: "확률과 통계 기초",
    url: "https://www.youtube.com/playlist?list=PL_DUMMY_PROBABILITY_04",
    createdAt: "2026-12-08T14:15:00.000Z",
  },
  {
    id: "link-discrete-math-05",
    title: "이산수학 입문",
    url: "https://www.youtube.com/playlist?list=PL_DUMMY_DISCRETE_MATH_05",
    createdAt: "2026-12-12T16:40:00.000Z",
  },
  {
    id: "link-differential-eq-06",
    title: "미분방정식 풀이 모음",
    url: "https://www.youtube.com/playlist?list=PL_DUMMY_DIFFERENTIAL_EQ_06",
    createdAt: "2026-12-18T11:20:00.000Z",
  },
];
