// 프로필 페이지: Neobrutalism 스타일 + 개발자 주석(comment) 콘셉트
// 반응형: 모바일(360~767) 100% / 패딩 16px, 태블릿(768~1023) 80% / 최대 480px, 데스크탑(1024~) 400px 고정
export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#FEFCE8] px-4 py-10 font-sans dark:bg-zinc-950">
      <section className="mx-auto w-full overflow-hidden rounded-2xl border-[3px] border-zinc-950 bg-white shadow-[6px_6px_0_0_#09090b] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#09090b] md:w-[80%] md:max-w-[480px] lg:w-[400px] lg:max-w-[400px] dark:border-zinc-100 dark:bg-zinc-900 dark:shadow-[6px_6px_0_0_#f4f4f5] dark:hover:shadow-[8px_8px_0_0_#f4f4f5]">
        {/* 에디터 상단 바 */}
        <div className="flex items-center justify-between border-b-[3px] border-zinc-950 bg-[#FFE45E] px-4 py-2.5 dark:border-zinc-100 dark:bg-[#FACC15]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full border-2 border-zinc-950 bg-[#FF6B6B]" />
            <span className="h-3 w-3 rounded-full border-2 border-zinc-950 bg-white" />
            <span className="h-3 w-3 rounded-full border-2 border-zinc-950 bg-[#4ADE80]" />
          </div>
          <span className="font-mono text-xs font-bold text-zinc-950">
            profile.ts
          </span>
          <a
            href="https://github.com/cay5972"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs font-bold text-zinc-950 underline decoration-2 underline-offset-2 transition-opacity hover:opacity-70"
          >
            @cay5972
          </a>
        </div>

        {/* 프로필 본문 (모바일 패딩 16px, 태블릿 이상 24px) */}
        <div className="p-4 md:p-6">
          <div className="flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-[3px] border-zinc-950 bg-[#7DD3FC] font-mono text-2xl font-black text-zinc-950 shadow-[3px_3px_0_0_#09090b] md:h-20 md:w-20 md:text-3xl dark:border-zinc-100 dark:shadow-[3px_3px_0_0_#f4f4f5]"
            >
              C
            </div>
            <div className="min-w-0">
              <span className="inline-block rounded-full border-2 border-zinc-950 bg-[#BBF7D0] px-2.5 py-0.5 font-mono text-[11px] font-bold text-zinc-950 dark:border-zinc-100">
                OPEN TO LEARN
              </span>
              <h1 className="mt-1.5 truncate text-xl font-black tracking-tight text-zinc-950 md:text-2xl dark:text-zinc-50">
                cay5972
              </h1>
              <p className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {"// vibe-coding learner"}
              </p>
            </div>
          </div>

          {/* 개발자 주석 & 코드 스타일 소개 */}
          <div className="mt-5 rounded-xl border-[3px] border-zinc-950 bg-zinc-50 p-4 font-mono text-[13px] leading-relaxed shadow-[4px_4px_0_0_#09090b] md:text-sm dark:border-zinc-100 dark:bg-zinc-950 dark:shadow-[4px_4px_0_0_#f4f4f5]">
            <div className="font-semibold text-emerald-700 dark:text-emerald-400">
              <p>{"/**"}</p>
              <p className="pl-2">{"* 안녕하세요, 바이브 코딩을 배우고 있습니다."}</p>
              <p className="pl-2">{"* 만들고, 고치고, 기록하면서 성장하는 중입니다."}</p>
              <p>{"*/"}</p>
            </div>

            <div className="mt-3.5 space-y-1 text-zinc-900 dark:text-zinc-100">
              <p>
                <span className="font-bold text-violet-700 dark:text-violet-400">const</span>{" "}
                <span className="font-bold text-sky-700 dark:text-sky-400">profile</span> = {"{"}
              </p>
              <p className="pl-4">
                handle: <span className="text-amber-700 dark:text-amber-300">&quot;cay5972&quot;</span>,
              </p>
              <p className="pl-4">
                status: <span className="text-amber-700 dark:text-amber-300">&quot;learning &amp; building&quot;</span>,
              </p>
              <p className="pl-4">
                github: <span className="text-amber-700 dark:text-amber-300">&quot;github.com/cay5972&quot;</span>,
              </p>
              <p>{"};"}</p>
            </div>

            <p className="mt-3.5 text-zinc-500 dark:text-zinc-400">
              {"// TODO: 프로젝트와 링크를 하나씩 추가해 나가기"}
            </p>
          </div>

          {/* GitHub 링크 버튼 */}
          <div className="mt-5">
            <a
              href="https://github.com/cay5972"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-xl border-[3px] border-zinc-950 bg-[#A78BFA] px-4 py-3 text-sm font-black text-zinc-950 shadow-[4px_4px_0_0_#09090b] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#09090b] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none dark:border-zinc-100 dark:shadow-[4px_4px_0_0_#f4f4f5] dark:hover:shadow-[2px_2px_0_0_#f4f4f5]"
            >
              GitHub 방문하기 →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
