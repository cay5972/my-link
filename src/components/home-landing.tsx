"use client";

import { Loader2 } from "lucide-react";
import { GoogleIcon } from "@/components/google-icon";
import { HomeLinksSection } from "@/components/home-links-section";
import { SocialLinks } from "@/components/social-links";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DUMMY_SOCIAL_LINKS } from "@/data/links";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/use-auth-store";

export function HomeLanding() {
  const user = useAuthStore((state) => state.user);
  const isAuthReady = useAuthStore((state) => state.isAuthReady);
  const isAuthPending = useAuthStore((state) => state.isAuthPending);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);

  if (!isAuthReady) {
    return (
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-16">
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 text-[14px] text-muted-foreground"
        >
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          <span>로그인 상태를 확인하는 중...</span>
        </div>
      </main>
    );
  }

  // 로그아웃 상태: 메인 랜딩 화면
  if (!user) {
    return (
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-16 sm:py-24">
        <section className="flex w-full max-w-[640px] flex-col items-center text-center">
          <h1 className="text-[32px] font-bold leading-[1.2] tracking-[-0.03em] text-foreground sm:text-[48px]">
            Development in One Link.
          </h1>
          <p className="mt-4 max-w-[460px] text-[16px] leading-[1.6] text-muted-foreground sm:text-[18px]">
            Showcase your git, blog, and more.
          </p>

          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={isAuthPending}
            onClick={() => void signInWithGoogle()}
            className="mt-9 h-12 rounded-[10px] border-border bg-card px-8 text-[15px] font-semibold text-foreground shadow-card transition-colors hover:border-ring hover:bg-accent"
          >
            {isAuthPending ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            ) : (
              <GoogleIcon className="size-4" />
            )}
            <span>Continue with Google</span>
          </Button>
        </section>
      </main>
    );
  }

  // 로그인 상태: Google 계정 정보 기반 프로필 카드 + 개인화된 링크 목록
  const userEmail = user.email || "";
  const displayName = userEmail.split("@")[0] || user.displayName || "사용자";
  const handle = `@${displayName}`;
  const initial = displayName.slice(0, 1).toUpperCase();

  return (
    <main className="flex flex-1 items-start justify-center overflow-x-hidden bg-background px-3 py-6 font-sans sm:px-4 sm:py-10">
      <Card className="mx-auto w-full min-w-0 gap-0 overflow-hidden md:w-[80%] md:max-w-[480px] lg:w-[420px] lg:max-w-[420px]">
        {/* 상단 바 */}
        <div className="flex items-center justify-between gap-2 border-b border-border bg-muted px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
            <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          </div>
          <span className="truncate font-mono text-[11px] font-semibold tracking-normal text-muted-foreground sm:text-[12px]">
            profile.ts
          </span>
          <span
            title={userEmail || displayName}
            className="max-w-[140px] truncate font-mono text-[11px] font-semibold tracking-normal text-brand-text sm:text-[12px]"
          >
            {handle}
          </span>
        </div>

        {/* 본문 */}
        <div className="p-4 md:p-6">
          {/* Google 계정 프로필 영역 */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Avatar className="h-14 w-14 font-mono sm:h-16 sm:w-16 md:h-20 md:w-20">
              {user.photoURL ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.photoURL}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="size-full object-cover"
                />
              ) : (
                <AvatarFallback className="text-xl sm:text-2xl md:text-3xl">
                  {initial}
                </AvatarFallback>
              )}
            </Avatar>

            <div className="min-w-0 flex-1">
              <span className="inline-flex h-5 items-center whitespace-nowrap rounded-[4px] border border-brand-border px-1.5 font-mono text-[10px] font-bold tracking-normal text-brand-text sm:px-2 sm:text-[11px]">
                GOOGLE · PROFILE
              </span>
              <h1 className="mt-1 truncate text-[20px] font-bold leading-[28px] tracking-[-0.3px] text-foreground sm:mt-1.5 sm:text-[22px] sm:leading-[30px]">
                {displayName}
              </h1>
              <p className="truncate font-mono text-[11px] leading-[16px] tracking-normal text-muted-foreground sm:text-[13px] sm:leading-[17px]">
                {userEmail ? `// ${userEmail}` : "// logged in"}
              </p>
            </div>
          </div>

          {/* 코드 스타일 프로필 정보 */}
          <div className="mt-4 overflow-hidden rounded-[8px] border border-border bg-muted p-3 font-mono text-[11px] leading-[19px] tracking-normal sm:mt-5 sm:p-4 sm:text-[13px] sm:leading-[20px]">
            <div className="text-brand-text">
              <p>{"/**"}</p>
              <p
                className="truncate pl-2"
                title={`* ${displayName}님의 MyLink 프로필입니다.`}
              >
                {`* ${displayName}님의 MyLink 프로필입니다.`}
              </p>
              <p className="truncate pl-2" title="* 나만의 링크를 한곳에 모아 관리합니다.">
                {"* 나만의 링크를 한곳에 모아 관리합니다."}
              </p>
              <p>{"*/"}</p>
            </div>

            <div className="mt-3 space-y-1 text-foreground/90 sm:mt-3.5">
              <p className="truncate">
                <span className="text-primary">const</span>{" "}
                <span className="text-foreground">profile</span> = {"{"}
              </p>
              <p className="truncate pl-3 sm:pl-4" title={`name: "${displayName}",`}>
                name:{" "}
                <span className="text-muted-foreground">&quot;{displayName}&quot;</span>,
              </p>
              {userEmail && (
                <p className="truncate pl-3 sm:pl-4" title={`email: "${userEmail}",`}>
                  email:{" "}
                  <span className="text-muted-foreground">&quot;{userEmail}&quot;</span>,
                </p>
              )}
              <p className="truncate pl-3 sm:pl-4" title='provider: "google",'>
                provider:{" "}
                <span className="text-muted-foreground">&quot;google&quot;</span>,
              </p>
              <p>{"};"}</p>
            </div>
          </div>

          {/* 소셜 미디어 아이콘 링크 */}
          <SocialLinks links={DUMMY_SOCIAL_LINKS} className="mt-4 sm:mt-5" />

          {/* 기존 액션 버튼 */}
          <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row">
            <a
              href="https://github.com/cay5972"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "default" }), "w-full sm:flex-1")}
            >
              GitHub 방문하기
            </a>
            <a
              href="https://github.com/cay5972/my-link"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "secondary" }), "w-full sm:w-auto")}
            >
              저장소
            </a>
          </div>

          {/* 구분선 + Firestore 연동 링크 목록 및 추가 */}
          <HomeLinksSection />
        </div>
      </Card>
    </main>
  );
}
