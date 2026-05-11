import { compareSync, hashSync } from "bcryptjs";
import { unstable_cache } from "next/cache";

import { backendFetch, backendRegister, backendSessionLogin } from "@/lib/backend-api";
import { connectToDatabase, hasBackendApi, isDemoMode } from "@/lib/db";
import { defaultCourses, normalizeCourse } from "@/lib/courses";
import { featuredResources, featuredTutorials, newsArticles, quizzes, referenceData } from "@/lib/seed-data";
import { NewsModel } from "@/models/News";
import { QuizModel } from "@/models/Quiz";
import { ResourceModel } from "@/models/Resource";
import { TutorialModel } from "@/models/Tutorial";
import { UserModel } from "@/models/User";
import { AppUser, Course, NewsArticle, NewsCategory, Quiz, Resource, Tutorial, TutorialSearchItem, UserRole } from "@/types";

function normalizeId(document: { _id?: unknown; id?: unknown } | any) {
  return {
    ...document,
    _id: String(document._id ?? document.id),
    topics: Array.isArray(document.topics) ? document.topics : [],
  };
}

const useBackendApi = hasBackendApi;

const getCachedBackendCourses = unstable_cache(
  async () => {
    const response = await backendFetch<{ success: boolean; data: any[] }>("/courses");
    return response.data.map((doc) => normalizeCourse(doc)).filter((course) => course.isActive);
  },
  ["backend-courses"],
  { revalidate: 300 },
);

const getCachedBackendTutorials = unstable_cache(
  async () => {
    const response = await backendFetch<{ success: boolean; data: any[] }>("/tutorials");
    return mergeTutorialsWithFallback(response.data.map((doc) => normalizeId(doc) as unknown as Tutorial));
  },
  ["backend-tutorials"],
  { revalidate: 300 },
);

const getCachedTutorialSearchItems = unstable_cache(
  async () => {
    const tutorials = useBackendApi
      ? await getCachedBackendTutorials()
      : isDemoMode
        ? featuredTutorials
        : ((await getTutorials()) as Tutorial[]);

    return tutorials.map((tutorial) => ({
      _id: tutorial._id,
      title: tutorial.title,
      slug: tutorial.slug,
      category: tutorial.category,
    })) satisfies TutorialSearchItem[];
  },
  ["tutorial-search-items"],
  { revalidate: 300 },
);

const getCachedBackendResources = unstable_cache(
  async () => {
    const response = await backendFetch<{ success: boolean; data: any[] }>("/resources");
    return response.data.map((doc) => ({
      ...(normalizeId(doc) as unknown as Resource),
      createdAt: new Date((doc as any).createdAt ?? Date.now()).toISOString(),
    }));
  },
  ["backend-resources"],
  { revalidate: 300 },
);

const getCachedBackendReferences = unstable_cache(
  async () => {
    const response = await backendFetch<{ success: boolean; data: typeof referenceData }>("/references");
    return response.data;
  },
  ["backend-references"],
  { revalidate: 300 },
);

function mergeTutorialsWithFallback(items: Tutorial[]) {
  const bySlug = new Map<string, Tutorial>();

  for (const tutorial of featuredTutorials) {
    bySlug.set(tutorial.slug, tutorial);
  }

  for (const tutorial of items) {
    bySlug.set(tutorial.slug, tutorial);
  }

  return Array.from(bySlug.values());
}

export async function getCourses() {
  if (useBackendApi) {
    return getCachedBackendCourses();
  }

  return defaultCourses;
}

export async function getTutorials(search?: string) {
  if (useBackendApi) {
    try {
      const items = await getCachedBackendTutorials();
      return search
        ? items.filter((item) =>
            `${item.title} ${item.category}`.toLowerCase().includes(search.toLowerCase()),
          )
        : items;
    } catch {
      const items = featuredTutorials.filter((item) =>
        search ? `${item.title} ${item.category}`.toLowerCase().includes(search.toLowerCase()) : true,
      );
      return items;
    }
  }

  if (isDemoMode) {
    const items = featuredTutorials.filter((item) =>
      search ? `${item.title} ${item.category}`.toLowerCase().includes(search.toLowerCase()) : true,
    );
    return items;
  }

  await connectToDatabase();
  const query = search
    ? {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { category: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  const documents = await TutorialModel.find(query).lean();
  return documents.map((doc) => normalizeId(doc) as unknown as Tutorial);
}

export async function getTutorialSearchItems() {
  if (useBackendApi || isDemoMode) {
    return getCachedTutorialSearchItems();
  }

  const tutorials = await getTutorials();
  return tutorials.map((tutorial) => ({
    _id: tutorial._id,
    title: tutorial.title,
    slug: tutorial.slug,
    category: tutorial.category,
  })) satisfies TutorialSearchItem[];
}

export async function getTutorialBySlug(slug: string) {
  if (useBackendApi) {
    try {
      const items = await getCachedBackendTutorials();
      const tutorial = items.find((item) => item.slug === slug) ?? null;
      if (tutorial) {
        return tutorial;
      }
    } catch {
      // Fall through to the local core tutorial set if backend content is not ready yet.
    }

    return featuredTutorials.find((item) => item.slug === slug) ?? null;
  }

  if (isDemoMode) {
    return featuredTutorials.find((item) => item.slug === slug) ?? null;
  }

  await connectToDatabase();
  const document = await TutorialModel.findOne({ slug }).lean();
  return document ? (normalizeId(document) as unknown as Tutorial) : null;
}

export async function upsertTutorial(payload: Partial<Tutorial>) {
  if (useBackendApi) {
    return { ...payload, _id: payload._id ?? `remote-${Date.now()}` } as Tutorial;
  }

  if (isDemoMode) {
    return { ...payload, _id: payload._id ?? `demo-${Date.now()}` } as Tutorial;
  }

  await connectToDatabase();
  const document = await TutorialModel.findOneAndUpdate(
    { slug: payload.slug },
    payload,
    { new: true, upsert: true, setDefaultsOnInsert: true },
  ).lean();

  return normalizeId(document) as unknown as Tutorial;
}

export async function deleteTutorial(slug: string) {
  if (useBackendApi) {
    return true;
  }

  if (isDemoMode) {
    return true;
  }

  await connectToDatabase();
  await TutorialModel.deleteOne({ slug });
  return true;
}

export async function getResources(search?: string) {
  if (useBackendApi) {
    const items = await getCachedBackendResources();

    return search
      ? items.filter((item) =>
          `${item.title} ${item.category}`.toLowerCase().includes(search.toLowerCase()),
        )
      : items;
  }

  if (isDemoMode) {
    return featuredResources.filter((resource) =>
      search ? `${resource.title} ${resource.category}`.toLowerCase().includes(search.toLowerCase()) : true,
    );
  }

  await connectToDatabase();
  const query = search
    ? {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { category: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  const documents = await ResourceModel.find(query).sort({ createdAt: -1 }).lean();
  return documents.map((doc) => ({
    ...(normalizeId(doc) as unknown as Resource),
    createdAt: new Date((doc as any).createdAt).toISOString(),
  }));
}

export async function getResourceById(id: string) {
  if (useBackendApi) {
    const items = await getCachedBackendResources();
    return items.find((item) => item._id === id) ?? null;
  }

  if (isDemoMode) {
    return featuredResources.find((item) => item._id === id) ?? null;
  }

  await connectToDatabase();
  const document = await ResourceModel.findById(id).lean();
  return document
    ? ({
        ...(normalizeId(document) as unknown as Resource),
        createdAt: new Date((document as any).createdAt).toISOString(),
      } as Resource)
    : null;
}

export async function upsertResource(payload: Partial<Resource>) {
  if (useBackendApi) {
    return {
      ...payload,
      _id: payload._id ?? `remote-resource-${Date.now()}`,
      createdAt: payload.createdAt ?? new Date().toISOString(),
    } as Resource;
  }

  if (isDemoMode) {
    return {
      ...payload,
      _id: payload._id ?? `resource-${Date.now()}`,
      createdAt: payload.createdAt ?? new Date().toISOString(),
    } as Resource;
  }

  await connectToDatabase();
  const existingId = payload._id || undefined;
  const document = existingId
    ? await ResourceModel.findByIdAndUpdate(existingId, payload, { new: true }).lean()
    : await ResourceModel.create(payload);

  return normalizeId(document.toJSON ? document.toJSON() : document) as unknown as Resource;
}

export async function deleteResource(id: string) {
  if (useBackendApi) {
    return true;
  }

  if (isDemoMode) {
    return true;
  }

  await connectToDatabase();
  await ResourceModel.findByIdAndDelete(id);
  return true;
}

export async function getQuizzesByTutorialId(tutorialId: string) {
  if (useBackendApi) {
    const response = await backendFetch<{ success: boolean; data: any[] }>(`/quizzes/${tutorialId}`);
    return response.data.map((doc) => normalizeId(doc) as unknown as Quiz);
  }

  if (isDemoMode) {
    return quizzes.filter((quiz) => quiz.tutorialId === tutorialId);
  }

  await connectToDatabase();
  const documents = await QuizModel.find({ tutorialId }).lean();
  return documents.map((doc) => normalizeId(doc) as unknown as Quiz);
}

export async function getReferences(type?: string) {
  if (useBackendApi) {
    const data = await getCachedBackendReferences();
    if (!type) {
      return data;
    }

    return data[type as keyof typeof data] ?? [];
  }

  if (!type) {
    return referenceData;
  }

  return referenceData[type as keyof typeof referenceData] ?? [];
}

type NewsQueryOptions = {
  search?: string;
  category?: string;
  tag?: string;
  publishedOnly?: boolean;
  page?: number;
  pageSize?: number;
};

function mapNews(document: any): NewsArticle {
  const normalized = normalizeId(document);

  return {
    ...(normalized as NewsArticle),
    createdAt: new Date(document.createdAt ?? normalized.createdAt ?? Date.now()).toISOString(),
    updatedAt: new Date(document.updatedAt ?? normalized.updatedAt ?? Date.now()).toISOString(),
  };
}

export async function getNewsArticles(options: NewsQueryOptions = {}) {
  const { search, category, tag, publishedOnly = true, page = 1, pageSize = 6 } = options;

  if (useBackendApi) {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    params.set("page", String(page));
    params.set("limit", String(pageSize));
    if (!publishedOnly) params.set("published", "false");

    const response = await backendFetch<{
      success: boolean;
      data: { items: any[]; total: number; page: number; limit: number };
    }>(`/news?${params.toString()}`);

    return {
      items: response.data.items.map((item) => mapNews(item)),
      total: response.data.total,
      page: response.data.page,
      pageSize: response.data.limit,
      totalPages: Math.max(1, Math.ceil(response.data.total / response.data.limit)),
    };
  }

  if (isDemoMode) {
    const filtered = newsArticles
      .filter((item) => (publishedOnly ? item.published : true))
      .filter((item) => (category ? item.category === category : true))
      .filter((item) => (tag ? item.tags.some((entry) => entry.toLowerCase() === tag.toLowerCase()) : true))
      .filter((item) =>
        search
          ? `${item.title} ${item.excerpt} ${item.tags.join(" ")}`.toLowerCase().includes(search.toLowerCase())
          : true,
      )
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

    const start = (page - 1) * pageSize;

    return {
      items: filtered.slice(start, start + pageSize),
      total: filtered.length,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(filtered.length / pageSize)),
    };
  }

  await connectToDatabase();
  const query: Record<string, any> = {};

  if (publishedOnly) query.published = true;
  if (category) query.category = category;
  if (tag) query.tags = { $in: [new RegExp(`^${tag}$`, "i")] };
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { excerpt: { $regex: search, $options: "i" } },
      { tags: { $regex: search, $options: "i" } },
    ];
  }

  const total = await NewsModel.countDocuments(query);
  const documents = await NewsModel.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .lean();

  return {
    items: documents.map((document) => mapNews(document)),
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getNewsBySlug(slug: string, includeDrafts = false) {
  if (useBackendApi) {
    const response = await backendFetch<{ success: boolean; data: any }>(`/news/slug/${slug}`);
    const article = response.data ? mapNews(response.data) : null;
    if (!includeDrafts && article && !article.published) {
      return null;
    }
    return article;
  }

  if (isDemoMode) {
    return newsArticles.find((item) => item.slug === slug && (includeDrafts ? true : item.published)) ?? null;
  }

  await connectToDatabase();
  const query = includeDrafts ? { slug } : { slug, published: true };
  const document = await NewsModel.findOne(query).lean();
  return document ? mapNews(document) : null;
}

export async function getNewsById(id: string) {
  if (useBackendApi) {
    const response = await backendFetch<{ success: boolean; data: any }>(`/news/${id}`);
    return response.data ? mapNews(response.data) : null;
  }

  if (isDemoMode) {
    return newsArticles.find((item) => item._id === id) ?? null;
  }

  await connectToDatabase();
  const document = await NewsModel.findById(id).lean();
  return document ? mapNews(document) : null;
}

export async function getRelatedNews(article: NewsArticle, limit = 3) {
  if (isDemoMode) {
    return newsArticles
      .filter((item) => item._id !== article._id && item.published && (item.category === article.category || item.tags.some((tag) => article.tags.includes(tag))))
      .slice(0, limit);
  }

  await connectToDatabase();
  const documents = await NewsModel.find({
    _id: { $ne: article._id },
    published: true,
    $or: [{ category: article.category }, { tags: { $in: article.tags } }],
  })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  return documents.map((document) => mapNews(document));
}

export async function getTrendingNews(limit = 4) {
  if (useBackendApi) {
    const response = await backendFetch<{
      success: boolean;
      data: { items: any[] };
    }>(`/news?published=true&limit=${limit}`);
    return response.data.items.map((item) => mapNews(item)).sort((a, b) => b.views - a.views).slice(0, limit);
  }

  if (isDemoMode) {
    return [...newsArticles].filter((item) => item.published).sort((a, b) => b.views - a.views).slice(0, limit);
  }

  await connectToDatabase();
  const documents = await NewsModel.find({ published: true }).sort({ views: -1, createdAt: -1 }).limit(limit).lean();
  return documents.map((document) => mapNews(document));
}

export async function upsertNewsArticle(payload: Partial<NewsArticle>, accessToken?: string) {
  const articlePayload = {
    title: payload.title,
    slug: payload.slug,
    content: payload.content,
    excerpt: payload.excerpt ?? payload.content?.slice(0, 160) ?? "",
    category: payload.category as NewsCategory,
    image: payload.image,
    author: payload.author,
    published: payload.published ?? false,
    views: payload.views ?? 0,
    tags: payload.tags ?? [],
  };

  if (useBackendApi) {
    const path = payload._id ? `/news/${payload._id}` : "/news";
    const response = await backendFetch<{ success: boolean; data: any }>(path, {
      method: payload._id ? "PUT" : "POST",
      body: JSON.stringify(articlePayload),
      accessToken,
    });
    return mapNews(response.data);
  }

  if (isDemoMode) {
    return {
      ...articlePayload,
      _id: payload._id ?? `news-${Date.now()}`,
      createdAt: payload.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as NewsArticle;
  }

  await connectToDatabase();

  if (payload._id) {
    const document = await NewsModel.findByIdAndUpdate(payload._id, articlePayload, { new: true }).lean();
    return mapNews(document);
  }

  const document = await NewsModel.create(articlePayload);
  return mapNews(document.toJSON());
}

export async function deleteNewsArticle(id: string, accessToken?: string) {
  if (isDemoMode) return true;
  if (useBackendApi) {
    await backendFetch(`/news/${id}`, { method: "DELETE", accessToken });
    return true;
  }
  await connectToDatabase();
  await NewsModel.findByIdAndDelete(id);
  return true;
}

export async function incrementNewsViewsBySlug(slug: string) {
  if (useBackendApi) {
    const article = await getNewsBySlug(slug, false);
    return article;
  }

  if (isDemoMode) {
    return newsArticles.find((item) => item.slug === slug) ?? null;
  }

  await connectToDatabase();
  const document = await NewsModel.findOneAndUpdate({ slug, published: true }, { $inc: { views: 1 } }, { new: true }).lean();
  return document ? mapNews(document) : null;
}

const demoUsers: Array<AppUser & { password: string }> = [
  {
    _id: "user-admin",
    name: "Admin User",
    email: "admin@aplus.dev",
    role: "admin",
    password: hashSync("admin123", 10),
  },
  {
    _id: "user-learner",
    name: "A+ Learner",
    email: "learner@aplus.dev",
    role: "user",
    password: hashSync("learner123", 10),
  },
];

export async function getUsers(accessToken?: string) {
  if (useBackendApi) {
    if (!accessToken) return [];
    const response = await backendFetch<{ success: boolean; data: any[] }>("/users", {
      accessToken,
    });
    return response.data.map((doc) => normalizeId(doc) as unknown as AppUser);
  }

  if (isDemoMode) {
    return demoUsers.map(({ password: _password, ...user }) => user);
  }

  await connectToDatabase();
  const documents = await UserModel.find().select("-password").lean();
  return documents.map((doc) => normalizeId(doc) as unknown as AppUser);
}

export async function updateUserRole(id: string, role: UserRole) {
  if (useBackendApi) {
    return true;
  }

  if (isDemoMode) {
    return true;
  }

  await connectToDatabase();
  await UserModel.findByIdAndUpdate(id, { role });
  return true;
}

export async function createUser({ name, email, password }: { name: string; email: string; password: string }) {
  const passwordHash = hashSync(password, 10);

  if (useBackendApi) {
    const response = await backendRegister({ name, email, password });
    return response.data;
  }

  if (isDemoMode) {
    return {
      _id: `user-${Date.now()}`,
      name,
      email,
      role: "user" as UserRole,
      password: passwordHash,
    };
  }

  await connectToDatabase();
  const user = await UserModel.create({
    name,
    email,
    password: passwordHash,
    role: "user",
  });

  return normalizeId(user.toJSON());
}

export async function verifyUser(email: string, password: string) {
  if (useBackendApi) {
    try {
      const response = await backendSessionLogin(email, password);
      const user = response.data.user;
      return {
        _id: user.id,
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        accessToken: response.data.token,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Authentication failed";
      throw new Error(message);
    }
  }

  if (isDemoMode) {
    const user = demoUsers.find((candidate) => candidate.email === email);
    if (!user || !compareSync(password, user.password)) {
      return null;
    }

    const { password: _password, ...safeUser } = user;
    return { ...safeUser, id: safeUser._id };
  }

  await connectToDatabase();
  const user = await UserModel.findOne({ email }).lean();
  const typedUser = user as any;
  if (!typedUser || !compareSync(password, typedUser.password)) {
    return null;
  }

  const { password: _password, ...safeUser } = typedUser;
  const normalized = normalizeId(safeUser) as unknown as AppUser;
  return { ...normalized, id: normalized._id };
}
