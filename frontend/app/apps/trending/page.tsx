import { AppShell } from "@/components/apps/AppShell";
import { TrendingWidget } from "@/components/apps/InteractiveWidgets";

export default async function TrendingPage() {
  return (
    <AppShell eyebrow="Discovery App" title="Track the most viewed and most downloaded content." description="Surface what learners are using most so your homepage and dashboards can feel current and alive.">
      <TrendingWidget />
    </AppShell>
  );
}
