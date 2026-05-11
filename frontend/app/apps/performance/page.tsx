import { AppShell } from "@/components/apps/AppShell";
import { PerformanceWidget } from "@/components/apps/InteractiveWidgets";

export default async function PerformancePage() {
  return (
    <AppShell eyebrow="Performance Tracker" title="See scores, weak subjects, and growth over time." description="Track learning performance so students know where they are improving and what topic should come next.">
      <PerformanceWidget />
    </AppShell>
  );
}
