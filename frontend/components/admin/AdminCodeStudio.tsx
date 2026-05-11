"use client";

import dynamic from "next/dynamic";
import { Play } from "lucide-react";
import { startTransition, useEffect, useMemo, useState } from "react";

import { getBackendApiUrl } from "@/lib/backend-api";
import { TutorialSection } from "@/types";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

type AdminCodeStudioProps = {
  value: TutorialSection;
  onChange: (value: TutorialSection) => void;
  accessToken?: string;
};

const defaultFiles = {
  html: "<main class=\"lesson\">\n  <h1>Hello Course Builder</h1>\n  <p>Design the page structure here.</p>\n</main>",
  css: "body {\n  margin: 0;\n  font-family: 'Segoe UI', Arial, sans-serif;\n  background: linear-gradient(180deg, #f8fbff, #eef4ff);\n}\n\n.lesson {\n  padding: 48px;\n}\n\nh1 {\n  color: #4f46e5;\n}",
  javascript: "const heading = document.querySelector('h1');\nif (heading) {\n  heading.insertAdjacentHTML('afterend', '<p>Interactive JavaScript is running.</p>');\n}",
  python: "print('Hello from Python')",
} as const;

function ensureFiles(section: TutorialSection) {
  return {
    html: section.files?.html ?? (section.language === "html" ? section.code : defaultFiles.html),
    css: section.files?.css ?? (section.language === "css" ? section.code : defaultFiles.css),
    javascript: section.files?.javascript ?? (section.language === "javascript" ? section.code : defaultFiles.javascript),
    python: section.files?.python ?? (section.language === "python" ? section.code : defaultFiles.python),
  };
}

function buildPreview(files: ReturnType<typeof ensureFiles>) {
  return `<!DOCTYPE html>
  <html>
    <head>
      <style>${files.css}</style>
    </head>
    <body>
      ${files.html}
      <script>${files.javascript}<\/script>
    </body>
  </html>`;
}

export function AdminCodeStudio({ value, onChange, accessToken }: AdminCodeStudioProps) {
  const files = useMemo(() => ensureFiles(value), [value]);
  const [activeTab, setActiveTab] = useState<"html" | "css" | "javascript" | "python">(value.language ?? "html");
  const [preview, setPreview] = useState(buildPreview(files));
  const [pythonOutput, setPythonOutput] = useState("Run Python to view output.");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setPreview(buildPreview(files));
  }, [files]);

  function updateFile(kind: "html" | "css" | "javascript" | "python", nextCode: string) {
    const nextFiles = {
      ...files,
      [kind]: nextCode,
    };

    onChange({
      ...value,
      language: kind,
      code: nextCode,
      heading: value.heading || "Code block",
      body: value.body || "",
      exampleTitle: value.exampleTitle || "Interactive example",
      runtimeOutput: kind === "python" ? value.runtimeOutput : "",
      files: nextFiles,
    });
  }

  async function runCurrent() {
    if (activeTab === "python") {
      if (!accessToken) {
        setPythonOutput("Sign in again to run Python.");
        return;
      }

      setRunning(true);
      setPythonOutput("Running Python...");

      try {
        const response = await fetch(getBackendApiUrl("/admin/code/run-python"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ code: files.python }),
        });

        const payload = await response.json();
        const stdout = payload?.data?.stdout ?? "";
        const stderr = payload?.data?.stderr ?? "";
        const nextOutput = [stdout, stderr].filter(Boolean).join("\n");
        setPythonOutput(nextOutput || "Python ran successfully with no output.");
        onChange({
          ...value,
          language: "python",
          code: files.python,
          heading: value.heading || "Code block",
          body: value.body || "",
          exampleTitle: value.exampleTitle || "Interactive example",
          runtimeOutput: nextOutput || "Python ran successfully with no output.",
          files,
        });
      } catch {
        setPythonOutput("Python execution failed.");
      } finally {
        setRunning(false);
      }

      return;
    }

    setPreview(buildPreview(files));
  }

  return (
    <div className="overflow-hidden rounded-[30px] border border-[#d9def3] bg-white shadow-[0_28px_80px_rgba(81,100,153,0.12)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8ebf6] bg-[linear-gradient(180deg,#ffffff,#f6f8ff)] px-5 py-4">
        <div className="flex flex-wrap gap-2">
          {(["html", "css", "javascript", "python"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => startTransition(() => setActiveTab(tab))}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === tab
                  ? "bg-[linear-gradient(180deg,#7d89ff,#4f46e5)] text-white shadow-[0_12px_28px_rgba(79,70,229,0.28)]"
                  : "bg-[#f2f4fb] text-slate-600 hover:bg-[#e8ecfb]"
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={runCurrent}
          disabled={running}
          className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          <Play className="h-4 w-4" />
          {running ? "Running..." : activeTab === "python" ? "Run Python" : "Run Preview"}
        </button>
      </div>

      <div className="grid min-h-[720px] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="border-b border-[#e8ebf6] lg:border-b-0 lg:border-r">
          <MonacoEditor
            theme="vs-dark"
            language={activeTab === "python" ? "python" : activeTab}
            value={files[activeTab]}
            onChange={(nextValue) => updateFile(activeTab, nextValue ?? "")}
            options={{
              minimap: { enabled: false },
              fontSize: 15,
              padding: { top: 18 },
              roundedSelection: true,
              scrollBeyondLastLine: false,
            }}
            height="720px"
          />
        </div>

        {activeTab === "python" ? (
          <div className="flex h-[720px] flex-col bg-[#0f172a] text-white">
            <div className="border-b border-white/10 px-5 py-4 text-sm font-semibold">Python Output</div>
            <pre className="flex-1 overflow-auto p-5 text-sm leading-7">{pythonOutput}</pre>
          </div>
        ) : (
          <iframe
            title="Code preview"
            sandbox="allow-scripts"
            srcDoc={preview}
            className="h-[720px] w-full bg-white"
          />
        )}
      </div>
    </div>
  );
}
