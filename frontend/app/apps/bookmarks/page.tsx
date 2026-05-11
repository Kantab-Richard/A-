import { AppShell } from "@/components/apps/AppShell";

export default async function BookmarksAppPage() {
  return (
    <AppShell eyebrow="User App" title="Saved tutorials, PDFs, and revision materials." description="Keep important learning items together so learners can jump back into them quickly.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {["HTML Tutorial", "WAEC Mathematics PDF", "SQL Reference Joins"].map((item) => (
          <div key={item} className="surface rounded-[24px] p-5">
            <p className="text-sm font-semibold text-[var(--brand)]">Saved Item</p>
            <h2 className="mt-2 text-2xl font-bold">{item}</h2>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
