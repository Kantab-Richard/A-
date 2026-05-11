import { Course } from "@/types";

const courseHrefOverrides: Record<string, string> = {
  html: "/tutorials/html-tutorial",
  css: "/tutorials/css-tutorial",
  javascript: "/tutorials/javascript-tutorial",
  python: "/tutorials/python-tutorial",
  sql: "/tutorials/sql-tutorial",
  react: "/references",
  ai: "/apps/ai-tutor",
  bootcamp: "/apps",
};

export const defaultCourses: Course[] = [
  { _id: "course-html", name: "HTML", slug: "html", href: "/tutorials/html-tutorial", description: "Structure and semantic web foundations.", sortOrder: 1, isActive: true },
  { _id: "course-css", name: "CSS", slug: "css", href: "/tutorials/css-tutorial", description: "Styling, layouts, and responsive design.", sortOrder: 2, isActive: true },
  { _id: "course-javascript", name: "JAVASCRIPT", slug: "javascript", href: "/tutorials/javascript-tutorial", description: "Interactive client-side programming.", sortOrder: 3, isActive: true },
  { _id: "course-python", name: "PYTHON", slug: "python", href: "/tutorials/python-tutorial", description: "Programming for automation, AI, and data.", sortOrder: 4, isActive: true },
  { _id: "course-sql", name: "SQL", slug: "sql", href: "/tutorials/sql-tutorial", description: "Querying and managing relational data.", sortOrder: 5, isActive: true },
  { _id: "course-react", name: "REACT", slug: "react", href: "/references", description: "Component-driven frontend development.", sortOrder: 6, isActive: true },
  { _id: "course-ai", name: "AI", slug: "ai", href: "/apps/ai-tutor", description: "AI learning tools and guided support.", sortOrder: 7, isActive: true },
  { _id: "course-bootcamp", name: "BOOTCAMP", slug: "bootcamp", href: "/apps", description: "Fast-track practical learning paths.", sortOrder: 8, isActive: true },
];

export function sanitizeCourseHref(href: string, slug: string) {
  if (courseHrefOverrides[slug]) {
    return courseHrefOverrides[slug];
  }

  const value = href.trim();
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("://") || value.toLowerCase().startsWith("javascript:")) {
    return `/courses/${slug}`;
  }

  return value;
}

export function getDefaultCourseHref(slug: string) {
  return courseHrefOverrides[slug] ?? `/tutorials/${slug}-tutorial`;
}

export function getCourseTutorialSlug(course: Pick<Course, "slug" | "href">) {
  const href = sanitizeCourseHref(course.href, course.slug);
  const match = href.match(/^\/tutorials\/([^/?#]+)/i);
  return match?.[1] ?? `${course.slug}-tutorial`;
}

export function normalizeCourse(document: { _id?: unknown; id?: unknown; name: string; slug: string; href: string; description?: string | null; sortOrder?: number; isActive?: boolean }) {
  return {
    _id: String(document._id ?? document.id),
    name: document.name,
    slug: document.slug,
    href: sanitizeCourseHref(document.href, document.slug),
    description: document.description ?? "",
    sortOrder: document.sortOrder ?? 0,
    isActive: document.isActive ?? true,
  } satisfies Course;
}
