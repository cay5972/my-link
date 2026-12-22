// 프로필 페이지: 치지직 design.md 기반 다크 캔버스 + 네온 그린 포인트 + 개발자 코멘트 스타일
// 반응형: 모바일(360~767) 100% / 패딩 16px, 태블릿(768~1023) 80% / 최대 480px, 데스크탑(1024~) 400px 고정
export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[var(--bg-weak)] px-4 py-10 font-sans">
      <section className="mx-auto w-full overflow-hidden rounded-[12px] border border-[var(--border-weak)] bg-[var(--bg-base)] shadow-[var(--shadow-card)] md:w-[80%] md:max-w-[480px] lg:w-[400px] lg:max-w-[400px]">
        {/* 상단 바 (design.md surface-weaker + 얇은 border-weak) */}
        <div className="flex items-center justify-between border-b border-[var(--border-weak)] bg-[var(--surface-weaker)] px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-base)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-base)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--brand-strong)]" />
          </div>
          <span className="font-mono text-[12px] font-semibold tracking-normal text-[var(--text-tertiary)]">
            profile.ts
          </span>
          <a
            href="https://github.com/cay5972"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[12px] font-semibold tracking-normal text-[var(--brand-text)] transition-colors hover:text-[var(--brand-stronger)]"
          >
            @cay5972
          </a>
        </div>

        {/* 프로필 본문 (모바일 패딩 16px, 태블릿 이상 24px) */}
        <div className="p-4 md:p-6">
          <div className="flex items-center gap-4">
            {/* 원형 프로필 아바타 */}
            <div
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--brand-base)] bg-[var(--surface-weak)] font-mono text-2xl font-bold text-[var(--brand-fill)] md:h-20 md:w-20 md:text-3xl"
            >
              C
            </div>

            <div className="min-w-0">
              {/* 태그 강조 칩 (design.md: radius 4px, 1px border-base, brand-text) */}
              <span className="inline-flex h-5 items-center rounded-[4px] border border-[var(--brand-chip-border)] px-2 font-mono text-[11px] font-bold tracking-normal text-[var(--brand-text)]">
                DEV · LEARNING
              </span>
              <h1 className="mt-1.5 truncate text-[22px] font-bold leading-[30px] tracking-[-0.3px] text-[var(--text-primary)]">
                cay5972
              </h1>
              <p className="font-mono text-[13px] leading-[17px] tracking-normal text-[var(--text-tertiary)]">
                {"// vibe-coding learner"}
              </p>
            </div>
          </div>

          {/* 개발자 주석 & 코드 스타일 소개 (design.md surface-weaker, radius 8px) */}
          <div className="mt-5 rounded-[8px] border border-[var(--border-weak)] bg-[var(--surface-weaker)] p-4 font-mono text-[13px] leading-[20px] tracking-normal">
            <div className="text-[var(--brand-text)]">
              <p>{"/**"}</p>
              <p className="pl-2">{"* 안녕하세요, 바이브 코딩을 배우고 있습니다."}</p>
              <p className="pl-2">{"* 만들고, 고치고, 기록하면서 성장하는 중입니다."}</p>
              <p>{"*/"}</p>
            </div>

            <div className="mt-3.5 space-y-1 text-[var(--text-secondary)]">
              <p>
                <span className="text-[var(--brand-stronger)]">const</span>{" "}
                <span className="text-[var(--text-primary)]">profile</span> = {"{"}
              </p>
              <p className="pl-4">
                handle: <span className="text-[var(--text-tertiary)]">&quot;cay5972&quot;</span>,
              </p>
              <p className="pl-4">
                status: <span className="text-[var(--text-tertiary)]">&quot;learning &amp; building&quot;</span>,
              </p>
              <p className="pl-4">
                github: <span className="text-[var(--text-tertiary)]">&quot;github.com/cay5972&quot;</span>,
              </p>
              <p>{"};"}</p>
            </div>

            <p className="mt-3.5 text-[var(--text-weak)]">
              {"// TODO: 프로젝트와 링크를 하나씩 추가해 나가기"}
            </p>
          </div>

          {/* 액션 버튼 (design.md: 높이 34px, radius 17px 알약 규칙, dark 네온 1차 버튼 + secondary) */}
          <div className="mt-5 flex gap-2">
            <a
              href="https://github.com/cay5972"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chzzk-primary flex h-[34px] flex-1 items-center justify-center rounded-[17px] px-3 text-[14px] font-semibold leading-[18px]"
            >
              GitHub 방문하기
            </a>
            <a
              href="https://github.com/cay5972/my-link"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chzzk-secondary flex h-[34px] items-center justify-center rounded-[17px] px-4 text-[14px] font-semibold leading-[18px]"
            >
              저장소
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
