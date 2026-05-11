export default function ReferencesLoading() {
  return (
    <div className="app-shell">
      <div className="h-[104px] border-b border-[var(--border)] bg-[var(--surface)]" />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <div className="surface rounded-[32px] p-6">
          <div className="h-5 w-40 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
          <div className="mt-4 h-12 w-96 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700" />
        </div>
        <div className="mt-6 grid gap-6 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="surface rounded-[28px] p-6">
              <div className="h-8 w-32 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
              <div className="mt-5 space-y-3">
                {Array.from({ length: 5 }).map((__, inner) => (
                  <div key={inner} className="h-20 animate-pulse rounded-[22px] bg-slate-200 dark:bg-slate-700" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
