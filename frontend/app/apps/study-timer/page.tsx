import { AppShell } from "@/components/apps/AppShell";
import { StudyTimerWidget } from "@/components/apps/InteractiveWidgets";

export default async function StudyTimerPage() {
  return (
    <AppShell eyebrow="Utility App" title="Pomodoro study timer for focused revision." description="Switch between focus and rest sessions so learners can work in repeatable, sustainable blocks.">
      <StudyTimerWidget />
    </AppShell>
  );
}
