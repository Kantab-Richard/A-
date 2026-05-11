import Link from "next/link";

import { AppShell } from "@/components/apps/AppShell";
import { appGroups } from "@/lib/app-catalog";

export default async function AppsPage() {
  return (
    <AppShell
      eyebrow="App Suite"
      title="A professional learning ecosystem for coding, exams, resources, discovery, and student tools."
      description="Browse the full collection of learning apps, utility tools, exam simulators, admin tools, and learner workflows now included in the platform."
    >
      <div className="space-y-8">
        {appGroups.map((group) => (
          <section key={group.title} className="surface rounded-[28px] p-6">
            <div className="mb-5">
              <p className="text-sm font-semibold text-[var(--brand)]">App Group</p>
              <h2 className="mt-2 text-3xl font-black">{group.title}</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.name} href={item.href} className="rounded-[24px] bg-[var(--surface-muted)] p-5 transition hover:-translate-y-1 hover:border-[var(--brand)]">
                    <Icon className="h-7 w-7 text-[var(--brand)]" />
                    <h3 className="mt-4 text-2xl font-bold">{item.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </AppShell>
  );
}
