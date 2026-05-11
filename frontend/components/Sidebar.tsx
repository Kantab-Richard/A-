"use client";

import { ChevronDown, ChevronRight, X } from "lucide-react";
import { useMemo, useState } from "react";

import Link from "next/link";

import { getFirstLeafPath } from "@/lib/tutorial-topics";
import { TopicNode, Tutorial } from "@/types";

type SidebarProps = {
  tutorials: Tutorial[];
  activeSlug?: string;
  activeTopicPath?: string[];
  topics?: TopicNode[];
  mobileOpen?: boolean;
  onClose?: () => void;
  tutorialTitle?: string;
};

function TopicBranch({
  tutorialSlug,
  node,
  depth = 0,
  activeTopicPath,
  parentPath = [],
  onNavigate,
}: {
  tutorialSlug: string;
  node: TopicNode;
  depth?: number;
  activeTopicPath: string[];
  parentPath?: string[];
  onNavigate?: () => void;
}) {
  const currentPath = [...parentPath, node.slug];
  const nodeSegments = activeTopicPath.slice(0, depth + 1);
  const isInActivePath = nodeSegments[depth] === node.slug;
  const defaultOpen = isInActivePath || depth === 0;
  const [open, setOpen] = useState(defaultOpen);

  const firstLeafPath = useMemo(() => {
    const current = getFirstLeafPath([node], parentPath);
    return current ? current.join("/") : currentPath.join("/");
  }, [currentPath, node, parentPath]);

  if (node.children?.length) {
    return (
      <div className="space-y-1.5">
        {depth === 0 ? (
          <h3 className="px-3 pb-1 pt-5 text-[2rem] font-normal leading-tight text-slate-950 dark:text-white">
            {node.title}
          </h3>
        ) : (
          <div
            className={`flex items-center justify-between gap-2 rounded-r-xl px-3 py-1.5 text-[15px] ${
              isInActivePath ? "bg-white/70 dark:bg-[#18241e]" : ""
            }`}
          >
            <Link
              href={`/tutorials/${tutorialSlug}?topic=${firstLeafPath}`}
              onClick={onNavigate}
              className={`min-w-0 flex-1 ${
                isInActivePath
                  ? "font-medium text-[var(--brand-dark)] dark:text-[var(--brand)]"
                  : "text-slate-900 hover:text-[var(--brand-dark)] dark:text-slate-200 dark:hover:text-[var(--brand)]"
              }`}
            >
              {node.title}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white hover:text-slate-700 dark:hover:bg-[#22332b] dark:hover:text-slate-100"
            >
              {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          </div>
        )}

        <div
          className={`${
            depth === 0 ? "ml-3 border-l border-slate-300 pl-0 dark:border-[#294036]" : "ml-4 border-l border-slate-300 pl-1 dark:border-[#294036]"
          } ${open || depth === 0 ? "block" : "hidden"}`}
        >
          {node.children.map((child) => (
            <TopicBranch
              key={`${node.slug}-${child.slug}`}
              tutorialSlug={tutorialSlug}
              node={child}
              depth={depth + 1}
              activeTopicPath={activeTopicPath}
              parentPath={currentPath}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    );
  }

  const isActiveLeaf = activeTopicPath[depth] === node.slug && activeTopicPath.length === depth + 1;
  const href = `/tutorials/${tutorialSlug}?topic=${currentPath.join("/")}`;

  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`block px-3 py-1.5 text-[15px] transition ${
        isActiveLeaf
          ? "bg-[var(--brand)] font-medium text-white"
          : "text-slate-900 hover:bg-white/75 hover:text-[var(--brand-dark)] dark:text-slate-200 dark:hover:bg-[#18241e] dark:hover:text-[var(--brand)]"
      }`}
    >
      {node.title}
    </Link>
  );
}

function SidebarBody({
  tutorials,
  activeSlug,
  activeTopicPath,
  topics,
  onNavigate,
}: {
  tutorials: Tutorial[];
  activeSlug?: string;
  activeTopicPath: string[];
  topics: TopicNode[];
  onNavigate?: () => void;
}) {
  return topics.length > 0 && activeSlug ? (
    <div className="space-y-4">
      {topics.map((topic) => (
        <TopicBranch
          key={topic.slug}
          tutorialSlug={activeSlug}
          node={topic}
          activeTopicPath={activeTopicPath}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  ) : (
    <div className="space-y-1 px-3">
      {tutorials.map((tutorial) => (
        <Link
          key={tutorial._id}
          href={`/tutorials/${tutorial.slug}`}
          onClick={onNavigate}
          className={`block px-3 py-2 text-sm ${
            activeSlug === tutorial.slug
              ? "bg-[var(--brand)] text-white"
              : "text-slate-900 hover:bg-white/75 dark:text-slate-200 dark:hover:bg-[#18241e]"
          }`}
        >
          {tutorial.title}
        </Link>
      ))}
    </div>
  );
}

export function Sidebar({
  tutorials,
  activeSlug,
  activeTopicPath = [],
  topics = [],
  mobileOpen = false,
  onClose,
  tutorialTitle,
}: SidebarProps) {

  return (
    <>
      <aside className="hidden min-w-[290px] self-stretch border-r border-slate-300 bg-[#e7eaee] xl:block dark:border-[#24342c] dark:bg-[#101814]">
        <div className="sticky top-[102px] h-[calc(100vh-120px)] overflow-y-auto px-0 py-3">
          <SidebarBody tutorials={tutorials} activeSlug={activeSlug} activeTopicPath={activeTopicPath} topics={topics} />
        </div>
      </aside>

      <div
        className={`fixed inset-0 z-[80] xl:hidden ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          onClick={onClose}
          className={`absolute inset-0 bg-slate-950/55 transition ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          aria-label="Close topics panel"
        />

        <aside
          className={`absolute inset-y-0 left-0 flex w-[86vw] max-w-[320px] flex-col bg-[#eef1f4] shadow-[18px_0_50px_rgba(15,23,42,0.25)] transition-transform dark:bg-[#101814] ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-slate-300 px-4 py-4 dark:border-[#24342c]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-dark)] dark:text-[var(--brand)]">
                Course Contents
              </p>
              <h2 className="mt-2 text-2xl font-normal text-slate-950 dark:text-white">{tutorialTitle ?? "Topics"}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-300 bg-white p-2 text-slate-700 shadow-sm dark:border-[#294036] dark:bg-[#14211c] dark:text-slate-200"
              aria-label="Close topics panel"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-0 py-3">
            <SidebarBody
              tutorials={tutorials}
              activeSlug={activeSlug}
              activeTopicPath={activeTopicPath}
              topics={topics}
              onNavigate={onClose}
            />
          </div>
        </aside>
      </div>
    </>
  );
}
