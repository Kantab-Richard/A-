import { AppShell } from "@/components/apps/AppShell";
import { QuizTrainer } from "@/components/apps/InteractiveWidgets";

export default async function QuizAppPage() {
  return (
    <AppShell eyebrow="Quiz App" title="MCQ practice with instant scoring and revision-friendly flow." description="Train with timed multiple-choice questions, immediate scoring, and compact review sessions designed for WAEC, BECE, NOVDEC, and tertiary learners.">
      <QuizTrainer />
    </AppShell>
  );
}
