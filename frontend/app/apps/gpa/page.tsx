import { AppShell } from "@/components/apps/AppShell";
import { GPAWidget } from "@/components/apps/InteractiveWidgets";

export default async function GPAPage() {
  return (
    <AppShell eyebrow="Utility App" title="Tertiary GPA calculator for semester planning." description="Input course units and grade points to estimate your semester GPA before results are finalized.">
      <GPAWidget />
    </AppShell>
  );
}
