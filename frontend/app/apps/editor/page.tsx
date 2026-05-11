import { CodeEditor } from "@/components/CodeEditor";
import { AppShell } from "@/components/apps/AppShell";

export default async function EditorAppPage() {
  return (
    <AppShell eyebrow="Core Learning App" title="Monaco code editor with live preview." description="Practice HTML, CSS, and JavaScript inside a VS Code-like experience with a split output panel.">
      <CodeEditor initialLanguage="html" />
    </AppShell>
  );
}
