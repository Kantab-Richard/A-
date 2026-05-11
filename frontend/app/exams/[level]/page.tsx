import { notFound } from "next/navigation";

import { AppShell } from "@/components/apps/AppShell";
import { examLevels, examSubjects } from "@/lib/app-catalog";

export default async function ExamLevelPage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const entry = examLevels.find((item) => item.slug === level);
  if (!entry) notFound();

  return (
    <AppShell eyebrow={entry.label} title={`${entry.label} practice by subject and year.`} description={entry.description}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {examSubjects.map((subject) => (
          <div key={`${entry.slug}-${subject.subject}-${subject.year}`} className="surface rounded-[24px] p-5">
            <p className="text-sm font-semibold text-[var(--brand)]">{subject.year}</p>
            <h2 className="mt-2 text-2xl font-bold">{subject.subject}</h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Difficulty: {subject.difficulty}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
