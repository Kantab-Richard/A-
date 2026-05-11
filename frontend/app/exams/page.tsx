import Link from "next/link";

import { AppShell } from "@/components/apps/AppShell";
import { examLevels } from "@/lib/app-catalog";

export default async function ExamsPage() {
  return (
    <AppShell eyebrow="Exam Practice" title="Past questions organized by level, subject, and year." description="Jump into BECE, WAEC, NOVDEC, and tertiary practice flows with structured question banks and mock experiences.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {examLevels.map((level) => (
          <Link key={level.slug} href={`/exams/${level.slug}`} className="surface rounded-[24px] p-5">
            <p className="text-sm font-semibold text-[var(--brand)]">Exam Level</p>
            <h2 className="mt-2 text-3xl font-black">{level.label}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{level.description}</p>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
