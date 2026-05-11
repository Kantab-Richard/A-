import Link from "next/link";

import { AppShell } from "@/components/apps/AppShell";

export default async function SlidesViewerAppPage() {
  return (
    <AppShell eyebrow="Resource App" title="Embedded slide viewer for PowerPoint learning decks." description="Open teaching slides and classroom-style presentations in a dedicated viewer flow.">
      <Link href="/resources/slides" className="surface inline-flex rounded-[24px] px-5 py-4 text-sm font-semibold">
        Open slides library
      </Link>
    </AppShell>
  );
}
