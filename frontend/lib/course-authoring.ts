import { getCourseTutorialSlug } from "@/lib/courses";
import { getTutorialTopics } from "@/lib/tutorial-topics";
import { Course, TopicNode, Tutorial } from "@/types";

export function mergeTutorialSources(tutorialsForNavbar: Tutorial[], adminTutorials: Tutorial[]) {
  const bySlug = new Map<string, Tutorial>();

  for (const tutorial of tutorialsForNavbar) {
    bySlug.set(tutorial.slug, tutorial);
  }

  for (const tutorial of adminTutorials) {
    bySlug.set(tutorial.slug, tutorial);
  }

  return Array.from(bySlug.values());
}

export function hydrateTutorialForEditing(tutorial: Tutorial | null, course: Course): Tutorial {
  if (!tutorial) {
    return {
      _id: "",
      title: `${course.name} Course`,
      slug: getCourseTutorialSlug(course),
      category: course.name,
      subject: "General",
      status: "draft",
      description: "",
      level: "General",
      duration: "Self-paced",
      content: [],
      topics: [],
      resourceIds: [],
      references: [],
    };
  }

  return {
    ...tutorial,
    title: tutorial.title || `${course.name} Course`,
    slug: tutorial.slug || getCourseTutorialSlug(course),
    category: tutorial.category || course.name,
    topics: getTutorialTopics(tutorial),
  };
}

export function findTutorialForCourse(course: Course, tutorials: Tutorial[]) {
  const tutorialSlug = getCourseTutorialSlug(course);

  return (
    tutorials.find((tutorial) => tutorial.slug === tutorialSlug) ??
    tutorials.find((tutorial) => tutorial.category.toLowerCase() === course.name.toLowerCase()) ??
    null
  );
}

export function countTopicNodes(nodes: TopicNode[]): number {
  return nodes.reduce((total, node) => total + 1 + countTopicNodes(node.children ?? []), 0);
}

export function getCourseArt(slug: string) {
  const artMap: Record<
    string,
    {
      palette: string;
      accent: string;
      title: string;
      motif: string;
    }
  > = {
    html: { palette: "from-amber-200 via-orange-100 to-rose-100", accent: "bg-orange-500", title: "Markup", motif: "</>" },
    css: { palette: "from-cyan-200 via-sky-100 to-indigo-100", accent: "bg-sky-500", title: "Layout", motif: "{ }" },
    javascript: { palette: "from-yellow-200 via-amber-100 to-lime-100", accent: "bg-yellow-500", title: "Logic", motif: "JS" },
    python: { palette: "from-blue-200 via-indigo-100 to-cyan-100", accent: "bg-indigo-500", title: "Automation", motif: "Py" },
    sql: { palette: "from-emerald-200 via-green-100 to-teal-100", accent: "bg-emerald-500", title: "Data", motif: "DB" },
    react: { palette: "from-cyan-200 via-blue-100 to-violet-100", accent: "bg-cyan-500", title: "Components", motif: "<>" },
    ai: { palette: "from-fuchsia-200 via-violet-100 to-indigo-100", accent: "bg-violet-500", title: "Intelligence", motif: "AI" },
    bootcamp: { palette: "from-slate-200 via-zinc-100 to-stone-100", accent: "bg-slate-700", title: "Sprint", motif: "01" },
    default: { palette: "from-violet-200 via-blue-100 to-cyan-50", accent: "bg-violet-500", title: "Studio", motif: "+" },
  };

  return artMap[slug] ?? artMap.default;
}
