import Link from "next/link";

import { AppShell } from "@/components/apps/AppShell";
import { getTutorials } from "@/lib/data";

export default async function TutorialViewerAppPage() {
  const tutorials = await getTutorials();

  return (
    <AppShell eyebrow="Core Learning App" title="Tutorial viewer with examples and Try it Yourself entry points." description="Browse lesson content, code examples, and guided language paths from a dedicated tutorial app.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tutorials.map((tutorial) => (
          <Link key={tutorial._id} href={`/tutorials/${tutorial.slug}`} className="surface rounded-[24px] p-5">
            <p className="text-sm font-semibold text-[var(--brand)]">{tutorial.category}</p>
            <h2 className="mt-2 text-2xl font-bold">{tutorial.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{tutorial.description}</p>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
