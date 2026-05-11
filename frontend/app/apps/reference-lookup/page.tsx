import Link from "next/link";

import { AppShell } from "@/components/apps/AppShell";

export default async function ReferenceLookupPage() {
  return (
    <AppShell eyebrow="Core Learning App" title="Reference lookup for HTML, CSS, and JavaScript." description="Jump into the searchable docs experience for tags, properties, and methods.">
      <div className="grid gap-4 md:grid-cols-3">
        {["HTML tags", "CSS properties", "JavaScript methods"].map((item) => (
          <Link key={item} href="/references" className="surface rounded-[24px] p-6">
            <h2 className="text-2xl font-bold">{item}</h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Instant lookup, clear summaries, and fast navigation.</p>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
