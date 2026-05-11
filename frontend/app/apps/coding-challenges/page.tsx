import { AppShell } from "@/components/apps/AppShell";
import { CodingChallengeWidget } from "@/components/apps/InteractiveWidgets";

export default async function CodingChallengesPage() {
  return (
    <AppShell eyebrow="Skill App" title="Small programming tasks to strengthen problem-solving." description="Give learners short, approachable coding prompts that connect tutorials to hands-on logic practice.">
      <CodingChallengeWidget />
    </AppShell>
  );
}
