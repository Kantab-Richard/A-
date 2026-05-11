"use client";

import { useMemo, useState } from "react";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Quiz } from "@/components/Quiz";
import { Sidebar } from "@/components/Sidebar";
import { TutorialContent } from "@/components/TutorialContent";
import { TopicNode, Resource, Tutorial, TutorialSearchItem, Quiz as QuizItem, Course } from "@/types";

type TutorialPageShellProps = {
  tutorial: Tutorial;
  tutorials: Tutorial[];
  tutorialSearchItems: TutorialSearchItem[];
  courses: Course[];
  tutorialTopics: TopicNode[];
  activeTopicPath: string[];
  activeTopic?: TopicNode | null;
  topicTrail: string[];
  relatedResources: Resource[];
  quizItems: QuizItem[];
};

function collectLeafPaths(nodes: TopicNode[], parentPath: string[] = []): string[][] {
  return nodes.flatMap((node) => {
    const currentPath = [...parentPath, node.slug];

    if (node.children?.length) {
      return collectLeafPaths(node.children, currentPath);
    }

    return [currentPath];
  });
}

export function TutorialPageShell({
  tutorial,
  tutorials,
  tutorialSearchItems,
  courses,
  tutorialTopics,
  activeTopicPath,
  activeTopic,
  topicTrail,
  relatedResources,
  quizItems,
}: TutorialPageShellProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const homeHref = useMemo(() => {
    if (!tutorialTopics.length) {
      return `/tutorials/${tutorial.slug}`;
    }

    const firstLeaf = collectLeafPaths(tutorialTopics)[0];
    return firstLeaf ? `/tutorials/${tutorial.slug}?topic=${firstLeaf.join("/")}` : `/tutorials/${tutorial.slug}`;
  }, [tutorial.slug, tutorialTopics]);

  const nextHref = useMemo(() => {
    if (!tutorialTopics.length || !activeTopicPath.length) {
      return null;
    }

    const leafPaths = collectLeafPaths(tutorialTopics);
    const currentPath = activeTopicPath.join("/");
    const currentIndex = leafPaths.findIndex((path) => path.join("/") === currentPath);

    if (currentIndex === -1 || currentIndex === leafPaths.length - 1) {
      return null;
    }

    return `/tutorials/${tutorial.slug}?topic=${leafPaths[currentIndex + 1].join("/")}`;
  }, [activeTopicPath, tutorial.slug, tutorialTopics]);

  return (
    <div className="app-shell">
      <Navbar
        tutorials={tutorialSearchItems}
        courses={courses}
        activeCourseSlug={tutorial.slug}
        showTopicMenuButton={tutorialTopics.length > 0}
        onOpenTopicMenu={() => setMobileSidebarOpen(true)}
      />

      <main className="grid w-full gap-0 py-0 xl:grid-cols-[290px_minmax(0,1fr)]">
        <Sidebar
          tutorials={tutorials}
          activeSlug={tutorial.slug}
          activeTopicPath={activeTopicPath}
          topics={tutorialTopics}
          mobileOpen={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
          tutorialTitle={tutorial.title}
        />

        <div className="space-y-6 px-4 py-5 md:px-5 lg:px-6 xl:pl-8 xl:pr-8">
          <TutorialContent
            tutorial={tutorial}
            activeTopic={activeTopic}
            topicTrail={topicTrail}
            homeHref={homeHref}
            nextHref={nextHref}
          />

          <section className="surface rounded-[28px] p-6">
            <h2 className="text-2xl font-bold">Attached Resources</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {relatedResources.map((resource) => (
                <a
                  key={resource._id}
                  href={`/resources/${resource._id}`}
                  className="rounded-[22px] bg-[var(--surface-muted)] p-5"
                >
                  <p className="text-sm font-semibold text-[var(--brand)]">{resource.type.toUpperCase()}</p>
                  <h3 className="mt-2 text-xl font-bold">{resource.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{resource.description}</p>
                </a>
              ))}
              {relatedResources.length === 0 && (
                <p className="text-sm text-slate-600 dark:text-slate-300">This tutorial does not have attached files yet.</p>
              )}
            </div>
          </section>

          {quizItems.length > 0 && <Quiz items={quizItems} />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
