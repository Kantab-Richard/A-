"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { TutorialSection } from "@/types";

function getFiles(section: TutorialSection) {
  return {
    html: section.files?.html ?? (section.language === "html" ? section.code : ""),
    css: section.files?.css ?? (section.language === "css" ? section.code : ""),
    javascript: section.files?.javascript ?? (section.language === "javascript" ? section.code : ""),
    python: section.files?.python ?? (section.language === "python" ? section.code : ""),
  };
}

function buildPreview(section: TutorialSection) {
  const files = getFiles(section);

  return `<!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <style>
        html, body {
          margin: 0;
          padding: 0;
          background: transparent;
          overflow: hidden;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        html::-webkit-scrollbar,
        body::-webkit-scrollbar,
        *::-webkit-scrollbar {
          display: none;
        }
        * {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        ${files.css}
      </style>
    </head>
    <body>
      ${files.html}
      <script>
        function reportSize() {
          const height = Math.max(
            document.documentElement.scrollHeight,
            document.body.scrollHeight,
            document.documentElement.offsetHeight,
            document.body.offsetHeight,
            document.documentElement.clientHeight,
            document.body.clientHeight
          );
          parent.postMessage({ type: 'course-preview-height', height }, '*');
        }
        window.addEventListener('load', reportSize);
        window.addEventListener('resize', reportSize);
        document.addEventListener('DOMContentLoaded', reportSize);
        if (typeof ResizeObserver !== 'undefined') {
          const resizeObserver = new ResizeObserver(() => reportSize());
          resizeObserver.observe(document.documentElement);
          resizeObserver.observe(document.body);
        }
        if (typeof MutationObserver !== 'undefined') {
          const mutationObserver = new MutationObserver(() => reportSize());
          mutationObserver.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            characterData: true,
          });
        }
        requestAnimationFrame(reportSize);
        setTimeout(reportSize, 50);
        setTimeout(reportSize, 250);
        setTimeout(reportSize, 600);
        setTimeout(reportSize, 1200);
      <\/script>
      <script>${files.javascript}<\/script>
      <script>
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const height = Math.max(
              document.documentElement.scrollHeight,
              document.body.scrollHeight,
              document.documentElement.offsetHeight,
              document.body.offsetHeight,
              document.documentElement.clientHeight,
              document.body.clientHeight
            );
            parent.postMessage({ type: 'course-preview-height', height }, '*');
          });
        });
      <\/script>
    </body>
  </html>`;
}

export function CourseRuntimePreview({ section }: { section: TutorialSection }) {
  const preview = useMemo(() => buildPreview(section), [section]);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [height, setHeight] = useState(640);
  const hasVisualRuntime =
    Boolean(section.files?.html) ||
    Boolean(section.files?.css) ||
    Boolean(section.files?.javascript) ||
    section.language === "html" ||
    section.language === "css" ||
    section.language === "javascript";

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.data?.type !== "course-preview-height") {
        return;
      }

      const nextHeight = Number(event.data.height);
      if (Number.isFinite(nextHeight) && nextHeight > 0) {
        setHeight(Math.max(320, nextHeight));
      }
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (section.language === "python") {
    return (
      <div className="mt-5 rounded-[22px] bg-[var(--code-bg)] p-5 text-white">
        <pre className="whitespace-pre-wrap text-sm leading-7">
          {section.runtimeOutput || "No saved Python output yet. Run the code in the admin editor first."}
        </pre>
      </div>
    );
  }

  if (!hasVisualRuntime) {
    return null;
  }

  return (
    <div className="mt-5 overflow-hidden rounded-[22px] bg-white shadow-sm">
      <iframe
        ref={iframeRef}
        title={section.heading}
        sandbox="allow-scripts"
        srcDoc={preview}
        scrolling="no"
        style={{ height }}
        className="w-full overflow-hidden bg-white"
      />
    </div>
  );
}
