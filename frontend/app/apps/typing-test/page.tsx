import { AppShell } from "@/components/apps/AppShell";
import { TypingTestWidget } from "@/components/apps/InteractiveWidgets";

export default async function TypingTestPage() {
  return (
    <AppShell eyebrow="Skill App" title="Typing speed and accuracy testing for digital confidence." description="Measure words per minute, watch your accuracy, and build keyboard confidence for computer-based exams and coding workflows.">
      <TypingTestWidget />
    </AppShell>
  );
}
