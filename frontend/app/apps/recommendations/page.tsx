import { AppShell } from "@/components/apps/AppShell";
import { RecommendationWidget } from "@/components/apps/InteractiveWidgets";

export default async function RecommendationsPage() {
  return (
    <AppShell eyebrow="Recommendation App" title="Smart next-step suggestions based on learner activity." description="Recommend what to learn next from recent performance, unfinished tutorials, saved resources, and weak-topic signals.">
      <RecommendationWidget />
    </AppShell>
  );
}
