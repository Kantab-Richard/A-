import { AppShell } from "@/components/apps/AppShell";
import { AITutorWidget } from "@/components/apps/InteractiveWidgets";

export default async function AITutorPage() {
  return (
    <AppShell eyebrow="Advanced App" title="AI tutor support for explanations, hints, and revision help." description="Create a conversational layer that can simplify difficult concepts and guide learners toward the next useful step.">
      <AITutorWidget />
    </AppShell>
  );
}
