import Link from "next/link";

import { AppShell } from "@/components/apps/AppShell";

export default async function PdfViewerAppPage() {
  return (
    <AppShell eyebrow="Resource App" title="Dedicated PDF viewer experience." description="Open revision PDFs with scroll, download, and fast file access.">
      <Link href="/resources/pdf" className="surface inline-flex rounded-[24px] px-5 py-4 text-sm font-semibold">
        Open PDF library
      </Link>
    </AppShell>
  );
}
