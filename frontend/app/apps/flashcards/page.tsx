import { AppShell } from "@/components/apps/AppShell";
import { FlashcardWidget } from "@/components/apps/InteractiveWidgets";

export default async function FlashcardsPage() {
  return (
    <AppShell eyebrow="Skill App" title="Flashcards for formulas, definitions, and quick recall." description="Flip through concise revision cards that support memorization across technical, coding, and exam subjects.">
      <FlashcardWidget />
    </AppShell>
  );
}
