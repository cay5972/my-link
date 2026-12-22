// 프로필 페이지: 치지직 design.md 기반 다크 캔버스 + 네온 그린 포인트 + 개발자 코멘트 스타일
// 반응형: 모바일 스몰(320~767) 100% / 패딩 16px, 태블릿(768~1023) 80% / 최대 480px, 데스크탑(1024~) 400px 고정
export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center overflow-x-hidden bg-[var(--bg-weak)] px-3 py-6 font-sans sm:px-4 sm:py-10">
      <section className="mx-auto w-full min-w-0 overflow-hidden rounded-[12px] border border-[var(--border-weak)] bg-[var(--bg-base)] shadow-[var(--shadow-card)] md:w-[80%] md:max-w-[480px] lg:w-[400px] lg:max-w-[400px]">
        {/* 상단 바 (design.md surface-weaker + 얇은 border-weak) */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-weak)] bg-[var(--surface-weaker)] px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-base)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-base)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--brand-strong)]" />
          </div>
          <span className="truncate font-mono text-[11px] font-semibold tracking-normal text-[var(--text-tertiary)] sm:text-[12px]">
            profile.ts
          </span>
          <a
            href="https://github.com/cay5972"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-mono text-[11px] font-semibold tracking-normal text-[var(--brand-text)] transition-colors hover:text-[var(--brand-stronger)] sm:text-[12px]"
          >
            @cay5972
          </a>
        </div>

        {/* 프로필 본문 (모바일 패딩 16px, 태블릿 이상 24px) */}
        <div className="p-4 md:p-6">
          <div className="flex items-center gap-3 sm:gap-4">
            {/* 원형 프로필 아바타 */}
            <div
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--brand-base)] bg-[var(--surface-weak)] font-mono text-xl font-bold text-[var(--brand-fill)] sm:h-16 sm:w-16 sm:text-2xl md:h-20 md:w-20 md:text-3xl"
            >
              C
            </div>

            <div className="min-w-0 flex-1">
              {/* 태그 강조 칩 (design.md: radius 4px, 1px border-base, brand-text) */}
              <span className="inline-flex h-5 items-center whitespace-nowrap rounded-[4px] border border-[var(--brand-chip-border)] px-1.5 font-mono text-[10px] font-bold tracking-normal text-[var(--brand-text)] sm:px-2 sm:text-[11px]">
                DEV · LEARNING
              </span>
              <h1 className="mt-1 truncate text-[20px] font-bold leading-[28px] tracking-[-0.3px] text-[var(--text-primary)] sm:mt-1.5 sm:text-[22px] sm:leading-[30px]">
                cay5972
              </h1>
              <p className="truncate font-mono text-[11px] leading-[16px] tracking-normal text-[var(--text-tertiary)] sm:text-[13px] sm:leading-[17px]">
                {"// vibe-coding learner"}
              </p>
            </div>
          </div>

          {/* 개발자 주석 & 코드 스타일 소개 (design.md surface-weaker, radius 8px) */}
          <div className="mt-4 overflow-hidden rounded-[8px] border border-[var(--border-weak)] bg-[var(--surface-weaker)] p-3 font-mono text-[11px] leading-[19px] tracking-normal sm:mt-5 sm:p-4 sm:text-[13px] sm:leading-[20px]">
            <div className="text-[var(--brand-text)]">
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

            <div className="mt-3 space-y-1 text-[var(--text-secondary)] sm:mt-3.5">
              <p className="truncate">
                <span className="text-[var(--brand-stronger)]">const</span>{" "}
                <span className="text-[var(--text-primary)]">profile</span> = {"{"}
              </p>
              <p
                className="truncate pl-3 sm:pl-4"
                title='handle: "cay5972",'
              >
                handle: <span className="text-[var(--text-tertiary)]">&quot;cay5972&quot;</span>,
              </p>
              <p
                className="truncate pl-3 sm:pl-4"
                title='status: "learning & building",'
              >
                status: <span className="text-[var(--text-tertiary)]">&quot;learning &amp; building&quot;</span>,
              </p>
              <p
                className="truncate pl-3 sm:pl-4"
                title='github: "github.com/cay5972",'
              >
                github: <span className="text-[var(--text-tertiary)]">&quot;github.com/cay5972&quot;</span>,
              </p>
              <p>{"};"}</p>
            </div>

            <p
              className="mt-3 truncate text-[var(--text-weak)] sm:mt-3.5"
              title="// TODO: 프로젝트와 링크를 하나씩 추가해 나가기"
            >
              {"// TODO: 프로젝트와 링크를 하나씩 추가해 나가기"}
            </p>
          </div>

          {/* 액션 버튼 (모바일 스몰: 세로 스택으로 잘림 방지, sm 이상: 가로 배치) */}
          <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row">
            <a
              href="https://github.com/cay5972"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chzzk-primary flex h-[34px] w-full items-center justify-center whitespace-nowrap rounded-[17px] px-3 text-[13px] font-semibold leading-[18px] sm:flex-1 sm:text-[14px]"
            >
              GitHub 방문하기
            </a>
            <a
              href="https://github.com/cay5972/my-link"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chzzk-secondary flex h-[34px] w-full items-center justify-center whitespace-nowrap rounded-[17px] px-4 text-[13px] font-semibold leading-[18px] sm:w-auto sm:text-[14px]"
            >
              저장소
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
