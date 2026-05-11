import { AppShell } from "@/components/apps/AppShell";
import { ResourceLibraryWidget } from "@/components/apps/InteractiveWidgets";

export default async function ResourceLibraryPage() {
  return (
    <AppShell eyebrow="Resource App" title="Resource library for PDFs and slides by subject, level, and year." description="Search and filter learning materials from one responsive, student-friendly catalog.">
      <ResourceLibraryWidget />
    </AppShell>
  );
}
