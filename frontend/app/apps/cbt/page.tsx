import { AppShell } from "@/components/apps/AppShell";
import { CBTPanel } from "@/components/apps/InteractiveWidgets";

export default async function CBTPage() {
  return (
    <AppShell eyebrow="CBT Simulator" title="A high-value exam simulator designed to feel like the real thing." description="Use a countdown timer, jump between questions, and submit your paper at the end just like a real computer-based test.">
      <CBTPanel />
    </AppShell>
  );
}
