"use client";

import Link from "next/link";

import { Bookmark } from "lucide-react";

import { CourseRuntimePreview } from "@/components/CourseRuntimePreview";
import { TopicNode, Tutorial } from "@/types";

type TutorialContentProps = {
  tutorial: Tutorial;
  activeTopic?: TopicNode | null;
  topicTrail?: string[];
  homeHref?: string;
  nextHref?: string | null;
};

export function TutorialContent({ tutorial, activeTopic, topicTrail = [], homeHref, nextHref }: TutorialContentProps) {
  const sections = activeTopic?.sections?.length ? activeTopic.sections : tutorial.content;
  const title = activeTopic?.title ?? tutorial.title;
  const description = activeTopic?.summary ?? tutorial.description;

  return (
    <article className="surface rounded-[28px] p-5 md:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-sm font-semibold text-[var(--brand-dark)]">
          {tutorial.category}
        </span>
        <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-sm">{tutorial.level}</span>
        <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-sm">{tutorial.duration}</span>
      </div>

      {topicTrail.length > 0 ? (
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand-dark)] dark:text-[var(--brand)]">
          {topicTrail.join(" / ")}
        </p>
      ) : null}

      <div className="mt-2 flex items-start justify-between gap-4">
        <h1 className="text-[2.2rem] font-normal tracking-[-0.04em] text-slate-950 dark:text-white lg:text-5xl">{title}</h1>
        <button
          type="button"
          className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--brand)] shadow-sm transition hover:border-[var(--brand)] dark:bg-[var(--surface)]"
          aria-label="Bookmark lesson"
        >
          <Bookmark className="h-5 w-5" />
        </button>
      </div>

      {(homeHref || nextHref) && (
        <div className="mt-5 flex items-center justify-between gap-3 md:hidden">
          {homeHref ? (
            <Link
              href={homeHref}
              className="inline-flex min-h-14 items-center rounded-xl bg-[var(--brand)] px-6 text-lg font-semibold text-white shadow-sm transition hover:bg-[var(--brand-dark)]"
            >
              Home
            </Link>
          ) : (
            <span />
          )}
          {nextHref ? (
            <Link
              href={nextHref}
              className="inline-flex min-h-14 items-center rounded-xl bg-[var(--brand)] px-6 text-lg font-semibold text-white shadow-sm transition hover:bg-[var(--brand-dark)]"
            >
              Next
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}

      <div
        className="admin-richtext mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300"
        dangerouslySetInnerHTML={{ __html: description }}
      />

      <div className="mt-8 space-y-8">
        {sections.map((section, index) => (
          <section key={`${section.heading}-${index}`} className="rounded-[24px] border border-transparent bg-white p-5">
            <CourseRuntimePreview section={section} />
          </section>
        ))}
      </div>
    </article>
  );
}
