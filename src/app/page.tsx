// 프로필 페이지: 개발자 주석(comment) 스타일로 구성한 간단한 자기소개 카드
export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-zinc-950">
      <section className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        {/* 에디터 상단 바 */}
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100/80 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            profile.ts
          </span>
          <a
            href="https://github.com/cay5972"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            @cay5972
          </a>
        </div>

        {/* 프로필 본문 */}
        <div className="px-7 py-8">
          <div className="flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-zinc-900 font-mono text-2xl font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              C
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                cay5972
              </h1>
              <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {"// vibe-coding learner"}
              </p>
            </div>
          </div>

          {/* 개발자 주석 & 코드 스타일 소개 */}
          <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5 font-mono text-sm leading-relaxed dark:border-zinc-800 dark:bg-zinc-950/70">
            <div className="text-emerald-700 dark:text-emerald-400">
              <p>{"/**"}</p>
              <p className="pl-2">{"* 안녕하세요, 바이브 코딩을 배우고 있습니다."}</p>
              <p className="pl-2">{"* 만들고, 고치고, 기록하면서 성장하는 중입니다."}</p>
              <p>{"*/"}</p>
            </div>

            <div className="mt-4 space-y-1 text-zinc-800 dark:text-zinc-200">
              <p>
                <span className="text-violet-600 dark:text-violet-400">const</span>{" "}
                <span className="text-sky-700 dark:text-sky-400">profile</span> = {"{"}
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

            <p className="mt-4 text-zinc-500 dark:text-zinc-500">
              {"// TODO: 프로젝트와 링크를 하나씩 추가해 나가기"}
            </p>
          </div>

          {/* GitHub 링크 버튼 */}
          <div className="mt-6">
            <a
              href="https://github.com/cay5972"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-xl bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              GitHub 방문하기
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
