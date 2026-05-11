import Link from "next/link";

import { AppShell } from "@/components/apps/AppShell";
import { getResources } from "@/lib/data";

export default async function SlideResourcesPage() {
  const resources = (await getResources()).filter((item) => item.type === "slide");
  return (
    <AppShell eyebrow="Slides Viewer App" title="Browse and open PowerPoint learning decks." description="Organized embedded slide viewing for workshops, revision classes, and lesson presentations.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {resources.map((resource) => (
          <Link key={resource._id} href={`/resources/${resource._id}`} className="surface rounded-[24px] p-5">
            <p className="text-sm font-semibold text-[var(--brand)]">{resource.category}</p>
            <h2 className="mt-2 text-2xl font-bold">{resource.title}</h2>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
