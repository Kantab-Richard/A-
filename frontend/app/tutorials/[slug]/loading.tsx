export default function TutorialLoading() {
  return (
    <div className="app-shell">
      <div className="h-[104px] border-b border-[var(--border)] bg-[var(--surface)]" />
      <main className="grid w-full gap-0 xl:grid-cols-[290px_minmax(0,1fr)]">
        <aside className="hidden min-w-[290px] border-r border-slate-300 bg-[#e7eaee] xl:block dark:border-[#24342c] dark:bg-[#101814]">
          <div className="space-y-4 px-3 py-6">
            <div className="h-10 w-40 animate-pulse rounded-xl bg-slate-300/70 dark:bg-slate-700/50" />
            {Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className="h-6 animate-pulse rounded-lg bg-slate-300/60 dark:bg-slate-700/40" />
            ))}
          </div>
        </aside>
        <div className="space-y-6 px-4 py-6 lg:px-6 xl:pl-8 xl:pr-8">
          <div className="surface rounded-[28px] p-6 lg:p-8">
            <div className="mb-8 flex gap-3">
              <div className="h-8 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
              <div className="h-8 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
              <div className="h-8 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
            </div>
            <div className="h-6 w-40 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
            <div className="mt-4 h-14 w-72 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700" />
            <div className="mt-4 h-20 max-w-3xl animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-700" />
            <div className="mt-10 h-[540px] animate-pulse rounded-[24px] bg-white dark:bg-[#15231d]" />
          </div>
        </div>
      </main>
    </div>
  );
}
