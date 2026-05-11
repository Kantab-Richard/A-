export default function EditorLoading() {
  return (
    <div className="app-shell">
      <div className="h-[104px] border-b border-[var(--border)] bg-[var(--surface)]" />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <div className="mb-6 max-w-3xl">
          <div className="h-5 w-32 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
          <div className="mt-4 h-12 w-96 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700" />
          <div className="mt-4 h-20 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-700" />
        </div>
        <div className="surface overflow-hidden rounded-[28px]">
          <div className="h-16 border-b border-[var(--border)] bg-slate-100 dark:bg-slate-800" />
          <div className="grid min-h-[560px] lg:grid-cols-2">
            <div className="h-[560px] animate-pulse border-b border-[var(--border)] bg-slate-200 dark:border-slate-700 dark:bg-slate-900 lg:border-b-0 lg:border-r" />
            <div className="h-[560px] animate-pulse bg-white dark:bg-[#15231d]" />
          </div>
        </div>
      </main>
    </div>
  );
}
