import { backendFetch } from "@/lib/backend-api";
import { defaultCourses } from "@/lib/courses";
import { AnalyticsSnapshot, AppModule, AppUser, Course, Exam, NewsArticle, Quiz, Resource, Tutorial } from "@/types";

function normalizeId<T extends { _id?: unknown; id?: unknown }>(document: T) {
  return {
    ...document,
    _id: String(document._id ?? document.id),
  };
}

export async function getAdminAnalytics(accessToken: string) {
  const response = await backendFetch<{ success: boolean; data: AnalyticsSnapshot }>("/admin/analytics", {
    accessToken,
  });
  return response.data;
}

export async function getAdminUsers(accessToken: string) {
  const response = await backendFetch<{ success: boolean; data: AppUser[] }>("/admin/users", {
    accessToken,
  });
  return response.data.map((item) => normalizeId(item) as AppUser);
}

export async function getAdminTutorials(accessToken: string) {
  const response = await backendFetch<{ success: boolean; data: Tutorial[] }>("/admin/tutorials", {
    accessToken,
  });
  return response.data.map((item) => normalizeId(item) as Tutorial);
}

export async function getAdminResources(accessToken: string) {
  const response = await backendFetch<{ success: boolean; data: Resource[] }>("/admin/resources", {
    accessToken,
  });
  return response.data.map((item) => normalizeId(item) as Resource);
}

export async function getAdminNews(accessToken: string) {
  const response = await backendFetch<{ success: boolean; data: NewsArticle[] }>("/admin/news", {
    accessToken,
  });
  return response.data.map((item) => normalizeId(item) as NewsArticle);
}

export async function getAdminQuizzes(accessToken: string) {
  const response = await backendFetch<{ success: boolean; data: Quiz[] }>("/admin/quizzes", {
    accessToken,
  });
  return response.data.map((item) => normalizeId(item) as Quiz);
}

export async function getAdminExams(accessToken: string) {
  const response = await backendFetch<{ success: boolean; data: Exam[] }>("/admin/exams", {
    accessToken,
  });
  return response.data.map((item) => normalizeId(item) as Exam);
}

export async function getAdminApps(accessToken: string) {
  const response = await backendFetch<{ success: boolean; data: AppModule[] }>("/admin/apps", {
    accessToken,
  });
  return response.data.map((item) => normalizeId(item) as AppModule);
}

export async function getAdminCourses(accessToken: string) {
  try {
    const response = await backendFetch<{ success: boolean; data: Course[] }>("/admin/courses", {
      accessToken,
    });
    return response.data.map((item) => normalizeId(item) as Course);
  } catch {
    return defaultCourses;
  }
}
