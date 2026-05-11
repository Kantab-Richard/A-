import { AppShell } from "@/components/apps/AppShell";
import { GradePredictorWidget } from "@/components/apps/InteractiveWidgets";

export default async function GradePredictorPage() {
  return (
    <AppShell eyebrow="Utility App" title="Predict what score you still need to pass." description="Model your remaining coursework and exam weight to understand the score required to reach your target grade.">
      <GradePredictorWidget />
    </AppShell>
  );
}
