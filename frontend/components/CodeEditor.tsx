"use client";

import dynamic from "next/dynamic";
import { Play } from "lucide-react";
import { startTransition, useDeferredValue, useEffect, useState } from "react";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const defaultTemplates = {
  html: "<!DOCTYPE html>\n<html>\n  <head>\n    <title>Try it Yourself</title>\n  </head>\n  <body>\n    <h1>A+ Academy</h1>\n    <p>Edit the code and run it.</p>\n  </body>\n</html>",
  css: "body {\n  font-family: Arial, sans-serif;\n  margin: 0;\n  padding: 32px;\n  background: #f1fff7;\n}\n\nh1 {\n  color: #04aa6d;\n}",
  javascript: "document.body.innerHTML = `\n  <main style=\"font-family: Arial; padding: 32px;\">\n    <h1 style=\"color:#04aa6d;\">Hello from JavaScript</h1>\n    <p>Build your interactive examples here.</p>\n  </main>\n`;",
};

type CodeEditorProps = {
  initialCode?: string;
  initialLanguage?: "html" | "css" | "javascript";
};

export function CodeEditor({ initialCode, initialLanguage = "html" }: CodeEditorProps) {
  const [language, setLanguage] = useState<"html" | "css" | "javascript">(initialLanguage);
  const [code, setCode] = useState(initialCode ?? defaultTemplates[initialLanguage]);
  const deferredCode = useDeferredValue(code);
  const [output, setOutput] = useState("");

  useEffect(() => {
    setCode(initialCode ?? defaultTemplates[language]);
  }, [initialCode, language]);

  useEffect(() => {
    setOutput(buildOutput(initialLanguage === "html" ? deferredCode : code, language));
  }, [code, deferredCode, initialLanguage, language]);

  return (
    <div className="surface overflow-hidden rounded-[28px]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
        <div className="flex items-center gap-2">
          {(["html", "css", "javascript"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => startTransition(() => setLanguage(item))}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                language === item ? "bg-[var(--brand)] text-white" : "bg-[var(--surface-muted)]"
              }`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOutput(buildOutput(code, language))}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white"
        >
          <Play className="h-4 w-4" />
          Run Code
        </button>
      </div>

      <div className="grid min-h-[560px] lg:grid-cols-2">
        <div className="border-b border-[var(--border)] lg:border-b-0 lg:border-r">
          <MonacoEditor
            theme="vs-dark"
            language={language}
            value={code}
            onChange={(value) => setCode(value ?? "")}
            options={{
              minimap: { enabled: false },
              fontSize: 15,
              padding: { top: 18 },
              roundedSelection: true,
              scrollBeyondLastLine: false,
            }}
            height="560px"
          />
        </div>

        <iframe
          title="Code output"
          sandbox="allow-scripts"
          srcDoc={output}
          className="h-[560px] w-full bg-white"
        />
      </div>
    </div>
  );
}

function buildOutput(code: string, language: "html" | "css" | "javascript") {
  if (language === "html") {
    return code;
  }

  if (language === "css") {
    return `<style>${code}</style><main><h1>CSS Preview</h1><p>This live surface updates as you edit styles.</p><button>Action</button></main>`;
  }

  return `<!DOCTYPE html><html><body><div id="app"></div><script>${code}<\/script></body></html>`;
}
