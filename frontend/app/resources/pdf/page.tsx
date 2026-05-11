import Link from "next/link";

import { AppShell } from "@/components/apps/AppShell";
import { getResources } from "@/lib/data";

export default async function PdfResourcesPage() {
  const resources = (await getResources()).filter((item) => item.type === "pdf");
  return (
    <AppShell eyebrow="PDF Viewer App" title="Browse and open study PDFs." description="Searchable PDF access for notes, exam packs, workbooks, and revision guides.">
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
