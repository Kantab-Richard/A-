"use client";

import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Eraser,
  FileImage,
  Heading1,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Paintbrush,
  Pilcrow,
  Quote,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type AuthoringTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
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

type ActionButton = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
};

export function AuthoringTextEditor({ value, onChange, placeholder }: AuthoringTextEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const [wordCount, setWordCount] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);

  useEffect(() => {
    if (!editorRef.current) return;

    if (editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
      const text = editorRef.current.textContent ?? "";
      setWordCount(text.trim().length > 0 ? text.trim().split(/\s+/).length : 0);
      setCharacterCount(text.trim().length);
    }
  }, [value]);

  function focusEditor() {
    editorRef.current?.focus();
  }

  function syncValue() {
    const nextValue = sanitizeRichTextHtml(editorRef.current?.innerHTML ?? "");
    const text = editorRef.current?.textContent ?? "";
    setWordCount(text.trim().length > 0 ? text.trim().split(/\s+/).length : 0);
    setCharacterCount(text.trim().length);
    onChange(nextValue);
  }

  function applyCommand(command: string, commandValue?: string) {
    focusEditor();
    document.execCommand(command, false, commandValue);
    syncValue();
  }

  function insertLink() {
    const url = window.prompt("Enter a URL or internal path", "https://");
    if (!url) return;
    if (url.trim().toLowerCase().startsWith("javascript:")) return;
    applyCommand("createLink", url.trim());
  }

  function insertImage() {
    const url = window.prompt("Enter an image URL", "https://");
    if (!url) return;
    if (!/^https?:\/\//i.test(url.trim()) && !url.trim().startsWith("/")) return;
    applyCommand("insertImage", url.trim());
  }

  function applyForeColor() {
    const color = window.prompt("Enter a text color", "#4f46e5");
    if (!color) return;
    applyCommand("foreColor", color);
  }

  const toolbarGroups = useMemo<ActionButton[][]>(
    () => [
      [
        { label: "Undo", icon: Undo2, onClick: () => applyCommand("undo") },
        { label: "Redo", icon: Redo2, onClick: () => applyCommand("redo") },
        { label: "Paragraph", icon: Pilcrow, onClick: () => applyCommand("formatBlock", "p") },
        { label: "Heading 1", icon: Heading1, onClick: () => applyCommand("formatBlock", "h1") },
        { label: "Heading 2", icon: Heading2, onClick: () => applyCommand("formatBlock", "h2") },
        { label: "Heading 3", icon: Heading3, onClick: () => applyCommand("formatBlock", "h3") },
      ],
      [
        { label: "Bold", icon: Bold, onClick: () => applyCommand("bold") },
        { label: "Italic", icon: Italic, onClick: () => applyCommand("italic") },
        { label: "Underline", icon: Underline, onClick: () => applyCommand("underline") },
        { label: "Strikethrough", icon: Strikethrough, onClick: () => applyCommand("strikeThrough") },
        { label: "Text color", icon: Paintbrush, onClick: applyForeColor },
        { label: "Clear formatting", icon: Eraser, onClick: () => applyCommand("removeFormat") },
      ],
      [
        { label: "Bullet list", icon: List, onClick: () => applyCommand("insertUnorderedList") },
        { label: "Numbered list", icon: ListOrdered, onClick: () => applyCommand("insertOrderedList") },
        { label: "Quote", icon: Quote, onClick: () => applyCommand("formatBlock", "blockquote") },
        { label: "Align left", icon: AlignLeft, onClick: () => applyCommand("justifyLeft") },
        { label: "Align center", icon: AlignCenter, onClick: () => applyCommand("justifyCenter") },
        { label: "Align right", icon: AlignRight, onClick: () => applyCommand("justifyRight") },
        { label: "Justify", icon: AlignJustify, onClick: () => applyCommand("justifyFull") },
      ],
      [
        { label: "Insert link", icon: Link2, onClick: insertLink },
        { label: "Insert image", icon: FileImage, onClick: insertImage },
      ],
    ],
    [],
  );

  return (
    <div className="overflow-hidden rounded-[30px] border border-[#d9def3] bg-white shadow-[0_28px_80px_rgba(81,100,153,0.12)]">
      <div className="border-b border-[#e8ebf6] bg-[linear-gradient(180deg,#ffffff,#f6f8ff)] px-5 py-4">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span className="rounded-full border border-[#e3e8f5] bg-white px-3 py-1.5 font-semibold">Advanced layout</span>
          <span className="rounded-full border border-[#e3e8f5] bg-white px-3 py-1.5 font-semibold">Research notes</span>
          <span className="rounded-full border border-[#e3e8f5] bg-white px-3 py-1.5 font-semibold">Scriptwriting tools</span>
          <span className="ml-auto rounded-full border border-[#e3e8f5] bg-white px-3 py-1.5 font-semibold">
            Word count: {wordCount}
          </span>
        </div>
      </div>

      <div className="space-y-3 border-b border-[#e8ebf6] bg-white px-4 py-3">
        {toolbarGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="flex flex-wrap items-center gap-2">
            {group.map((button) => {
              const Icon = button.icon;
              return (
                <button
                  key={button.label}
                  type="button"
                  onClick={button.onClick}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-transparent text-slate-600 transition hover:border-[#d7ddf0] hover:bg-[#f6f8ff] hover:text-[#4f46e5]"
                  aria-label={button.label}
                  title={button.label}
                >
                  <Icon className="h-4.5 w-4.5" />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="bg-[linear-gradient(180deg,#fdfdff_0%,#f7f9ff_100%)] p-8">
        <div className="mx-auto min-h-[720px] max-w-[860px] rounded-[20px] border border-[#ebeff8] bg-white px-16 py-14 shadow-[0_24px_70px_rgba(148,163,184,0.14)]">
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={syncValue}
            onBlur={syncValue}
            data-placeholder={placeholder ?? "Start writing your chapter here..."}
            className="authoring-richtext min-h-[580px] text-[20px] leading-[2.05] text-slate-800 outline-none"
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#e8ebf6] bg-[#fbfcff] px-5 py-3 text-sm text-slate-500">
        <span>Full authoring editor</span>
        <span>{characterCount} characters</span>
      </div>
    </div>
  );
}
