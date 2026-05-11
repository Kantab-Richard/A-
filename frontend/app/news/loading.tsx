export default function NewsLoading() {
  return (
    <div className="app-shell">
      <div className="h-[104px] border-b border-[var(--border)] bg-[var(--surface)]" />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <div className="h-56 animate-pulse rounded-[32px] bg-slate-200 dark:bg-slate-800" />
        <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <div className="surface rounded-[28px] p-6">
              <div className="h-14 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-700" />
            </div>
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="surface h-52 animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
          <aside className="space-y-6">
            <div className="surface rounded-[28px] p-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="mt-4 h-24 animate-pulse rounded-[22px] bg-slate-200 first:mt-0 dark:bg-slate-700" />
              ))}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
