import { notFound, redirect } from "next/navigation";

import { TutorialPageShell } from "@/components/TutorialPageShell";
import { getQuizzesByTutorialId, getResources, getTutorialBySlug, getTutorials } from "@/lib/data";
import { getCourses } from "@/lib/data";
import { findTopicByPath, getFirstLeafPath, getTopicHeadline, getTutorialTopics } from "@/lib/tutorial-topics";

export default async function TutorialPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ topic?: string }>;
}) {
  const { slug } = await params;
  const { topic } = await searchParams;
  const tutorialsPromise = getTutorials();
  const coursesPromise = getCourses();
  const resourcesPromise = getResources();
  const tutorials = await tutorialsPromise;
  const tutorial = tutorials.find((item) => item.slug === slug) ?? (await getTutorialBySlug(slug));

  if (!tutorial) {
    notFound();
  }

  const tutorialTopics = getTutorialTopics(tutorial);
  const rawTopicPath = topic
    ?.split("/")
    .map((segment) => segment.trim())
    .filter(Boolean) ?? [];

  if (tutorialTopics.length > 0) {
    const firstLeaf = getFirstLeafPath(tutorialTopics);
    if (!rawTopicPath.length && firstLeaf) {
      redirect(`/tutorials/${tutorial.slug}?topic=${firstLeaf.join("/")}`);
    }

    if (rawTopicPath.length > 0) {
      const activeTopicCheck = findTopicByPath(tutorialTopics, rawTopicPath);
      if (!activeTopicCheck && firstLeaf) {
        redirect(`/tutorials/${tutorial.slug}?topic=${firstLeaf.join("/")}`);
      }
    }
  }

  const [quizItems, resources] = await Promise.all([getQuizzesByTutorialId(tutorial._id), resourcesPromise]);

  const relatedResources = resources.filter((resource) => tutorial.resourceIds.includes(resource._id));
  const activeTopic = tutorialTopics.length > 0 && rawTopicPath.length ? findTopicByPath(tutorialTopics, rawTopicPath) : null;
  const topicTrail = tutorialTopics.length > 0 && rawTopicPath.length ? getTopicHeadline(tutorialTopics, rawTopicPath) : [];

  return (
    <TutorialPageShell
      tutorial={tutorial}
      tutorials={tutorials}
      tutorialSearchItems={tutorials.map((item) => ({
        _id: item._id,
        title: item.title,
        slug: item.slug,
        category: item.category,
      }))}
      courses={await coursesPromise}
      tutorialTopics={tutorialTopics}
      activeTopicPath={rawTopicPath}
      activeTopic={activeTopic}
      topicTrail={topicTrail}
      relatedResources={relatedResources}
      quizItems={quizItems}
    />
  );
}
