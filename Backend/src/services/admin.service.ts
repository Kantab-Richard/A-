import {
  AppVisibility,
  ContentStatus,
  Level,
  NewsCategory,
  Prisma,
  ResourceType,
  Subject,
  UserRole,
  UserStatus,
} from "@prisma/client";

import { prisma } from "../lib/prisma.js";
import { slugify } from "../utils/slugify.js";

const defaultApps = [
  {
    name: "Code Editor App",
    key: "code-editor",
    description: "Interactive HTML, CSS, and JavaScript coding workspace.",
    visibility: "active",
    category: "Learning",
  },
  {
    name: "Quiz App",
    key: "quiz",
    description: "Practice quizzes with instant scoring and explanations.",
    visibility: "active",
    category: "Assessment",
  },
  {
    name: "CBT Exam App",
    key: "cbt-exam",
    description: "Timed WAEC and BECE style exam simulator.",
    visibility: "active",
    category: "Assessment",
  },
  {
    name: "Calculator Tools",
    key: "calculator-tools",
    description: "Scientific, GPA, and grade prediction tools.",
    visibility: "active",
    category: "Utilities",
  },
  {
    name: "Typing Test App",
    key: "typing-test",
    description: "Typing practice with speed and accuracy reporting.",
    visibility: "hidden",
    category: "Skills",
  },
  {
    name: "Flashcards App",
    key: "flashcards",
    description: "Study memory cards for formulas and definitions.",
    visibility: "active",
    category: "Skills",
  },
] as const;

function withSlug<T extends { title?: string; slug?: string }>(payload: T) {
  return {
    ...payload,
    slug: payload.slug || slugify(payload.title ?? ""),
  };
}

function asStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function asNumberOrNull(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function asJsonArray(value: unknown) {
  return Array.isArray(value) ? (value as Prisma.InputJsonValue) : ([] as Prisma.InputJsonValue);
}

function asLevel(value: unknown) {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function tutorialData(payload: Record<string, unknown>): Prisma.TutorialUncheckedCreateInput {
  const nextPayload = withSlug(payload);
  return {
    title: String(nextPayload.title ?? ""),
    slug: String(nextPayload.slug ?? ""),
    category: String(nextPayload.category ?? ""),
    subject: (nextPayload.subject as Subject) ?? Subject.General,
    status: (nextPayload.status as ContentStatus) ?? "draft",
    description: String(nextPayload.description ?? ""),
    level: String(nextPayload.level ?? ""),
    duration: String(nextPayload.duration ?? ""),
    content: asJsonArray(nextPayload.content),
    topics: asJsonArray(nextPayload.topics),
    resourceIds: asStringArray(nextPayload.resourceIds),
    references: asStringArray(nextPayload.references),
    tags: asStringArray(nextPayload.tags),
  };
}

function resourceData(payload: Record<string, unknown>): Prisma.ResourceUncheckedCreateInput {
  return {
    title: String(payload.title ?? ""),
    description: String(payload.description ?? ""),
    type: payload.type as ResourceType,
    fileUrl: String(payload.fileUrl ?? ""),
    thumbnail: typeof payload.thumbnail === "string" && payload.thumbnail.length > 0 ? payload.thumbnail : null,
    category: String(payload.category ?? ""),
    subject: (payload.subject as Subject) ?? Subject.General,
    level: asLevel(payload.level) as Level | null,
    status: (payload.status as ContentStatus) ?? "draft",
    year: asNumberOrNull(payload.year),
    tags: asStringArray(payload.tags),
    tutorialId: typeof payload.tutorialId === "string" && payload.tutorialId.length > 0 ? payload.tutorialId : null,
    createdBy: String(payload.createdBy ?? ""),
  };
}

function newsData(payload: Record<string, unknown>): Prisma.NewsUncheckedCreateInput {
  const nextPayload = withSlug(payload);
  return {
    title: String(nextPayload.title ?? ""),
    slug: String(nextPayload.slug ?? ""),
    content: String(nextPayload.content ?? ""),
    excerpt: String(nextPayload.excerpt ?? String(nextPayload.content ?? "").slice(0, 160)),
    category: nextPayload.category as NewsCategory,
    subject: (nextPayload.subject as Subject) ?? Subject.General,
    level: asLevel(nextPayload.level) as Level | null,
    status: (nextPayload.status as ContentStatus) ?? "draft",
    image: String(nextPayload.image ?? ""),
    author: String(nextPayload.author ?? ""),
    published: nextPayload.status === "published" || nextPayload.published === true,
    tags: asStringArray(nextPayload.tags),
  };
}

function quizData(payload: Record<string, unknown>): Prisma.QuizUncheckedCreateInput {
  return {
    tutorialId: String(payload.tutorialId ?? ""),
    level: asLevel(payload.level) as Level | null,
    subject: (payload.subject as Subject) ?? Subject.General,
    status: (payload.status as ContentStatus) ?? "draft",
    question: String(payload.question ?? ""),
    options: asStringArray(payload.options),
    answer: String(payload.answer ?? ""),
    explanation: String(payload.explanation ?? ""),
  };
}

function examData(payload: Record<string, unknown>): Prisma.ExamUncheckedCreateInput {
  const nextPayload = withSlug(payload);
  return {
    title: String(nextPayload.title ?? ""),
    slug: String(nextPayload.slug ?? ""),
    subject: (nextPayload.subject as Subject) ?? Subject.General,
    level: nextPayload.level as Level,
    category: String(nextPayload.category ?? "exam"),
    status: (nextPayload.status as ContentStatus) ?? "draft",
    tags: asStringArray(nextPayload.tags),
    year: Number(nextPayload.year ?? 0),
    durationMinutes: Number(nextPayload.durationMinutes ?? 0),
    description: String(nextPayload.description ?? ""),
    questions: asJsonArray(nextPayload.questions),
  };
}

export async function ensureDefaultApps() {
  await Promise.all(
    defaultApps.map((app) =>
      prisma.appModule.upsert({
        where: { key: app.key },
        create: {
          name: app.name,
          key: app.key,
          description: app.description,
          visibility: app.visibility as AppVisibility,
          category: app.category,
        },
        update: {},
      }),
    ),
  );
}

export async function getAdminOverview() {
  await ensureDefaultApps();

  const [
    totalUsers,
    totalTutorials,
    totalExams,
    totalNewsArticles,
    totalResources,
    activeUsersToday,
    mostViewedNews,
    appUsage,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.tutorial.count({ where: { status: { not: ContentStatus.archived } } }),
    prisma.exam.count({ where: { status: { not: ContentStatus.archived } } }),
    prisma.news.count({ where: { status: { not: ContentStatus.archived } } }),
    prisma.resource.count({ where: { status: { not: ContentStatus.archived } } }),
    prisma.user.count({
      where: {
        updatedAt: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
        },
        status: "active",
      },
    }),
    prisma.news.findFirst({
      where: { status: { not: ContentStatus.archived } },
      orderBy: [{ views: "desc" }, { createdAt: "desc" }],
    }),
    prisma.appModule.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] }),
  ]);

  return {
    totalUsers,
    totalTutorials,
    totalExams,
    totalNewsArticles,
    totalResources,
    activeUsersToday,
    mostViewedContent: (mostViewedNews as any)?.title ?? "No published content yet",
    appUsage: appUsage.map((app, index) => ({
      label: app.name,
      value: app.visibility === "active" ? 80 - index * 6 : app.visibility === "hidden" ? 42 : 10,
    })),
    userGrowth: [
      { label: "Jan", users: 54 },
      { label: "Feb", users: 82 },
      { label: "Mar", users: 119 },
      { label: "Apr", users: 163 },
      { label: "May", users: 211 },
    ],
    examPerformance: [
      { label: "BECE", score: 68 },
      { label: "WAEC", score: 73 },
      { label: "NOVDEC", score: 64 },
      { label: "TERTIARY", score: 78 },
    ],
  };
}

export function listAdminUsers() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      image: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export function updateAdminUser(id: string, payload: { role?: string; status?: string }) {
  return prisma.user.update({
    where: { id },
    data: {
      role: payload.role as UserRole | undefined,
      status: payload.status as UserStatus | undefined,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      image: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export function listAdminTutorials() {
  return prisma.tutorial.findMany({ orderBy: { updatedAt: "desc" } });
}

export function createAdminTutorial(payload: Record<string, unknown>) {
  return prisma.tutorial.create({ data: tutorialData(payload) });
}

export function updateAdminTutorial(id: string, payload: Record<string, unknown>) {
  return prisma.tutorial.update({ where: { id }, data: tutorialData(payload) });
}

export function archiveAdminTutorial(id: string) {
  return prisma.tutorial.update({ where: { id }, data: { status: ContentStatus.archived } });
}

export function listAdminResources() {
  return prisma.resource.findMany({ orderBy: { updatedAt: "desc" } });
}

export function createAdminResource(payload: Record<string, unknown>) {
  return prisma.resource.create({ data: resourceData(payload) });
}

export function updateAdminResource(id: string, payload: Record<string, unknown>) {
  return prisma.resource.update({ where: { id }, data: resourceData(payload) });
}

export function archiveAdminResource(id: string) {
  return prisma.resource.update({ where: { id }, data: { status: ContentStatus.archived } });
}

export function listAdminNews() {
  return prisma.news.findMany({ orderBy: { updatedAt: "desc" } });
}

export function createAdminNews(payload: Record<string, unknown>) {
  return prisma.news.create({ data: newsData(payload) });
}

export function updateAdminNews(id: string, payload: Record<string, unknown>) {
  return prisma.news.update({ where: { id }, data: newsData(payload) });
}

export function archiveAdminNews(id: string) {
  return prisma.news.update({
    where: { id },
    data: { status: ContentStatus.archived, published: false },
  });
}

export function listAdminQuizzes() {
  return prisma.quiz.findMany({ orderBy: { updatedAt: "desc" } });
}

export function createAdminQuiz(payload: Record<string, unknown>) {
  return prisma.quiz.create({ data: quizData(payload) });
}

export function updateAdminQuiz(id: string, payload: Record<string, unknown>) {
  return prisma.quiz.update({ where: { id }, data: quizData(payload) });
}

export function archiveAdminQuiz(id: string) {
  return prisma.quiz.update({ where: { id }, data: { status: ContentStatus.archived } });
}

export function listAdminExams() {
  return prisma.exam.findMany({ orderBy: { updatedAt: "desc" } });
}

export function createAdminExam(payload: Record<string, unknown>) {
  return prisma.exam.create({ data: examData(payload) });
}

export function updateAdminExam(id: string, payload: Record<string, unknown>) {
  return prisma.exam.update({ where: { id }, data: examData(payload) });
}

export function archiveAdminExam(id: string) {
  return prisma.exam.update({ where: { id }, data: { status: ContentStatus.archived } });
}

export async function listAdminApps() {
  await ensureDefaultApps();
  return prisma.appModule.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] });
}

export function updateAdminApp(id: string, payload: { visibility: string; description?: string }) {
  return prisma.appModule.update({
    where: { id },
    data: {
      visibility: payload.visibility as AppVisibility,
      description: payload.description,
    },
  });
}
