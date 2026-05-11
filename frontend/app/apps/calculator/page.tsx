import { AppShell } from "@/components/apps/AppShell";
import { ScientificCalculatorWidget } from "@/components/apps/InteractiveWidgets";

export default async function CalculatorPage() {
  return (
    <AppShell eyebrow="Utility App" title="Scientific calculator for senior high and tertiary study." description="Handle arithmetic, trigonometry, powers, roots, and quick exam calculations from one responsive study tool.">
      <ScientificCalculatorWidget />
    </AppShell>
  );
}
