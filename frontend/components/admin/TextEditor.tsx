"use client";

import {
  Bold,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Pilcrow,
  Quote,
  Redo2,
  RemoveFormatting,
  Underline,
  Undo2,
} from "lucide-react";
import { useEffect, useRef } from "react";

type TextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

type ToolbarButton = {
  label: string;
  icon: typeof Bold;
  action: () => void;
};

function sanitizeRichTextHtml(html: string) {
  if (typeof window === "undefined") {
    return html;
  }

  const parser = new DOMParser();
  const documentNode = parser.parseFromString(html, "text/html");

  documentNode.querySelectorAll("script, style, iframe, object, embed").forEach((node) => node.remove());

  documentNode.body.querySelectorAll("*").forEach((element) => {
    [...element.attributes].forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();

      if (name.startsWith("on")) {
        element.removeAttribute(attribute.name);
        return;
      }

      if ((name === "href" || name === "src") && (value.startsWith("javascript:") || value.startsWith("data:text/html"))) {
        element.removeAttribute(attribute.name);
      }
    });
  });

  return documentNode.body.innerHTML;
}

export function TextEditor({ value, onChange, placeholder }: TextEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    if (editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value]);

  function focusEditor() {
    editorRef.current?.focus();
  }

  function syncValue() {
    onChange(sanitizeRichTextHtml(editorRef.current?.innerHTML ?? ""));
  }

  function applyCommand(command: string, commandValue?: string) {
    focusEditor();
    document.execCommand(command, false, commandValue);
    syncValue();
  }

  function insertLink() {
    const url = window.prompt("Enter a URL or internal path", "https://");
    if (!url) return;

    const safeValue = url.trim();
    if (safeValue.toLowerCase().startsWith("javascript:")) return;
    applyCommand("createLink", safeValue);
  }

  function insertImage() {
    const url = window.prompt("Enter an image URL", "https://");
    if (!url) return;

    const safeValue = url.trim();
    if (!/^https?:\/\//i.test(safeValue) && !safeValue.startsWith("/")) return;
    applyCommand("insertImage", safeValue);
  }

  const buttons: ToolbarButton[] = [
    { label: "Bold", icon: Bold, action: () => applyCommand("bold") },
    { label: "Italic", icon: Italic, action: () => applyCommand("italic") },
    { label: "Underline", icon: Underline, action: () => applyCommand("underline") },
    { label: "Paragraph", icon: Pilcrow, action: () => applyCommand("formatBlock", "p") },
    { label: "Heading 2", icon: Heading2, action: () => applyCommand("formatBlock", "h2") },
    { label: "Heading 3", icon: Heading3, action: () => applyCommand("formatBlock", "h3") },
    { label: "Bullet list", icon: List, action: () => applyCommand("insertUnorderedList") },
    { label: "Numbered list", icon: ListOrdered, action: () => applyCommand("insertOrderedList") },
    { label: "Quote", icon: Quote, action: () => applyCommand("formatBlock", "blockquote") },
    { label: "Link", icon: Link2, action: insertLink },
    { label: "Image", icon: ImageIcon, action: insertImage },
    { label: "Undo", icon: Undo2, action: () => applyCommand("undo") },
    { label: "Redo", icon: Redo2, action: () => applyCommand("redo") },
    { label: "Clear formatting", icon: RemoveFormatting, action: () => applyCommand("removeFormat") },
  ];

  return (
    <div className="overflow-hidden rounded-[26px] border border-[var(--border)] bg-white dark:bg-slate-950">
      <div className="flex flex-wrap gap-2 border-b border-[var(--border)] bg-slate-50 px-3 py-3 dark:bg-slate-900">
        {buttons.map((button) => {
          const Icon = button.icon;
          return (
            <button
              key={button.label}
              type="button"
              onClick={button.action}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-slate-600 transition hover:border-[var(--border)] hover:bg-white hover:text-[var(--brand)] dark:text-slate-300 dark:hover:bg-slate-950"
              aria-label={button.label}
              title={button.label}
            >
              <Icon className="h-4 w-4" />
            </button>
          );
        })}
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={(event) => onChange((event.target as HTMLDivElement).innerHTML)}
        onBlur={syncValue}
        data-placeholder={placeholder ?? "Start writing..."}
        className="admin-richtext min-h-[260px] px-5 py-4 text-sm leading-7 text-slate-800 outline-none dark:text-slate-100"
      />

      <div className="flex items-center justify-between border-t border-[var(--border)] bg-slate-50 px-4 py-2 text-xs text-slate-500 dark:bg-slate-900 dark:text-slate-400">
        <span>Rich text editor</span>
        <span>{(editorRef.current?.textContent ?? "").trim().length} characters</span>
      </div>
    </div>
  );
}
