import { AppShell } from "@/components/apps/AppShell";
import { SearchWidget } from "@/components/apps/InteractiveWidgets";

export default async function SearchAppPage() {
  return (
    <AppShell eyebrow="Discovery App" title="Search tutorials, exams, files, and tools from one place." description="Global discovery helps students find exactly what they need without bouncing between sections.">
      <SearchWidget />
    </AppShell>
  );
}
