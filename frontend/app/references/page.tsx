import { Navbar } from "@/components/Navbar";
import { getReferences } from "@/lib/data";
import { getNavbarData } from "@/lib/navbar-data";

export default async function ReferencesPage() {
  const [navbarData, allReferences] = await Promise.all([getNavbarData(), getReferences()]);
  const typedEntries = Object.entries(allReferences) as Array<
    [string, Array<{ name: string; description: string; category: string }>]
  >;

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <div className="surface rounded-[32px] p-6">
          <p className="text-sm font-semibold text-[var(--brand)]">Reference library</p>
          <h1 className="mt-2 text-4xl font-black">HTML tags, CSS properties, and JavaScript methods.</h1>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-3">
          {typedEntries.map(([type, entries]) => (
            <section key={type} className="surface rounded-[28px] p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-2xl font-bold capitalize">{type}</h2>
                <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-dark)]">
                  {entries.length} items
                </span>
              </div>
              <div className="space-y-3">
                {entries.map((entry) => (
                  <div key={entry.name} className="rounded-[22px] bg-[var(--surface-muted)] p-4">
                    <p className="font-semibold">{entry.name}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{entry.description}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
