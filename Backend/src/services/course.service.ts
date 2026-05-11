import { prisma } from "../lib/prisma.js";
import { slugify } from "../utils/slugify.js";

const defaultCourses = [
  { name: "HTML", href: "/tutorials/html-tutorial", description: "Structure and semantic web foundations.", sortOrder: 1 },
  { name: "CSS", href: "/tutorials/css-tutorial", description: "Styling, layouts, and responsive design.", sortOrder: 2 },
  { name: "JAVASCRIPT", href: "/tutorials/javascript-tutorial", description: "Interactive client-side programming.", sortOrder: 3 },
  { name: "PYTHON", href: "/tutorials/python-tutorial", description: "Programming for automation, AI, and data.", sortOrder: 4 },
  { name: "SQL", href: "/tutorials/sql-tutorial", description: "Querying and managing relational data.", sortOrder: 5 },
  { name: "REACT", href: "/references", description: "Component-driven frontend development.", sortOrder: 6 },
  { name: "AI", href: "/apps/ai-tutor", description: "AI learning tools and guided support.", sortOrder: 7 },
  { name: "BOOTCAMP", href: "/apps", description: "Fast-track practical learning paths.", sortOrder: 8 },
] as const;

function sanitizeHref(input: unknown, slug: string) {
  const value = typeof input === "string" ? input.trim() : "";
  if (!value) {
    return `/courses/${slug}`;
  }

  if (!value.startsWith("/") || value.startsWith("//") || value.includes("://") || value.toLowerCase().startsWith("javascript:")) {
    return `/courses/${slug}`;
  }

  return value;
}

function normalizeCoursePayload(payload: Record<string, unknown>) {
  const name = String(payload.name ?? "").trim().toUpperCase();
  const slug = slugify(String(payload.slug ?? name));

  return {
    name,
    slug,
    href: sanitizeHref(payload.href, slug),
    description: typeof payload.description === "string" && payload.description.trim().length > 0 ? payload.description.trim() : null,
    sortOrder: Number(payload.sortOrder ?? 0) || 0,
    isActive: payload.isActive !== false,
  };
}

export async function ensureDefaultCourses() {
  await Promise.all(
    defaultCourses.map((course) =>
      prisma.course.upsert({
        where: { slug: slugify(course.name) },
        create: {
          name: course.name,
          slug: slugify(course.name),
          href: course.href,
          description: course.description,
          sortOrder: course.sortOrder,
          isActive: true,
        },
        update: {},
      }),
    ),
  );
}

export async function listPublicCourses() {
  await ensureDefaultCourses();

  return prisma.course.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function listAdminCourses() {
  await ensureDefaultCourses();

  return prisma.course.findMany({
    orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
  });
}

export async function createAdminCourse(payload: Record<string, unknown>) {
  return prisma.course.create({
    data: normalizeCoursePayload(payload),
  });
}

export async function updateAdminCourse(id: string, payload: Record<string, unknown>) {
  return prisma.course.update({
    where: { id },
    data: normalizeCoursePayload(payload),
  });
}

export async function archiveAdminCourse(id: string) {
  return prisma.course.update({
    where: { id },
    data: { isActive: false },
  });
}
