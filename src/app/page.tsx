import Link from "next/link";
import { LinkList } from "@/components/link-list";
import { SocialLinks } from "@/components/social-links";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DUMMY_LINKS, DUMMY_SOCIAL_LINKS } from "@/data/links";
import { cn } from "@/lib/utils";

// 메인 페이지: 기존 프로필 카드 + 더미 소셜 미디어 + 강의 링크 목록 통합
export default function Home() {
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
          <a
            href="https://github.com/cay5972"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-mono text-[11px] font-semibold tracking-normal text-brand-text transition-colors hover:text-primary sm:text-[12px]"
          >
            @cay5972
          </a>
        </div>

        {/* 본문 */}
        <div className="p-4 md:p-6">
          {/* 기존 프로필 영역 */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Avatar
              aria-hidden="true"
              className="h-14 w-14 font-mono sm:h-16 sm:w-16 md:h-20 md:w-20"
            >
              <AvatarFallback className="text-xl sm:text-2xl md:text-3xl">
                C
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <span className="inline-flex h-5 items-center whitespace-nowrap rounded-[4px] border border-brand-border px-1.5 font-mono text-[10px] font-bold tracking-normal text-brand-text sm:px-2 sm:text-[11px]">
                DEV · LEARNING
              </span>
              <h1 className="mt-1 truncate text-[20px] font-bold leading-[28px] tracking-[-0.3px] text-foreground sm:mt-1.5 sm:text-[22px] sm:leading-[30px]">
                cay5972
              </h1>
              <p className="truncate font-mono text-[11px] leading-[16px] tracking-normal text-muted-foreground sm:text-[13px] sm:leading-[17px]">
                {"// vibe-coding learner"}
              </p>
            </div>
          </div>

          {/* 기존 코드 스타일 소개 */}
          <div className="mt-4 overflow-hidden rounded-[8px] border border-border bg-muted p-3 font-mono text-[11px] leading-[19px] tracking-normal sm:mt-5 sm:p-4 sm:text-[13px] sm:leading-[20px]">
            <div className="text-brand-text">
              <p>{"/**"}</p>
              <p
                className="truncate pl-2"
                title="* 안녕하세요, 바이브 코딩을 배우고 있습니다."
              >
                {"* 안녕하세요, 바이브 코딩을 배우고 있습니다."}
              </p>
              <p
                className="truncate pl-2"
                title="* 만들고, 고치고, 기록하며 성장 중입니다."
              >
                {"* 만들고, 고치고, 기록하며 성장 중입니다."}
              </p>
              <p>{"*/"}</p>
            </div>

            <div className="mt-3 space-y-1 text-foreground/90 sm:mt-3.5">
              <p className="truncate">
                <span className="text-primary">const</span>{" "}
                <span className="text-foreground">profile</span> = {"{"}
              </p>
              <p className="truncate pl-3 sm:pl-4" title='handle: "cay5972",'>
                handle: <span className="text-muted-foreground">&quot;cay5972&quot;</span>,
              </p>
              <p
                className="truncate pl-3 sm:pl-4"
                title='status: "learning & building",'
              >
                status:{" "}
                <span className="text-muted-foreground">
                  &quot;learning &amp; building&quot;
                </span>
                ,
              </p>
              <p
                className="truncate pl-3 sm:pl-4"
                title='github: "github.com/cay5972",'
              >
                github:{" "}
                <span className="text-muted-foreground">&quot;github.com/cay5972&quot;</span>,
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

          {/* 구분선 + 통합된 링크 목록 */}
          <div className="mt-6 border-t border-border pt-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold tracking-[-0.3px] text-foreground">
                모아둔 링크
              </h2>
              <Link
                href="/links"
                className="text-[12px] font-medium text-brand-text transition-colors hover:text-primary"
              >
                링크 페이지 보기 →
              </Link>
            </div>
            <LinkList links={DUMMY_LINKS} />
          </div>
        </div>
      </Card>
    </main>
  );
}
