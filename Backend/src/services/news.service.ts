import { NewsCategory, Prisma } from "@prisma/client";

import { prisma } from "../lib/prisma.js";
import { slugify } from "../utils/slugify.js";

export async function listNews(query: {
  search?: string;
  category?: string;
  published?: string;
  page?: string;
  limit?: string;
}) {
  const page = Number(query.page ?? "1");
  const limit = Number(query.limit ?? "10");
  const where: Prisma.NewsWhereInput = {};

  if (query.category) where.category = query.category as NewsCategory;
  if (query.published === "true") where.published = true;
  if (query.published === "false") where.published = false;
  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: "insensitive" } },
      { excerpt: { contains: query.search, mode: "insensitive" } },
      { content: { contains: query.search, mode: "insensitive" } },
      { tags: { has: query.search } },
    ];
  }

  const total = await prisma.news.count({ where });
  const items = await prisma.news.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * limit,
    take: limit,
  });

  return { items, page, limit, total };
}

export async function createNews(input: any) {
  return prisma.news.create({
    data: {
      ...input,
      slug: input.slug || slugify(input.title),
      excerpt: input.excerpt || String(input.content).slice(0, 160),
      tags: Array.isArray(input.tags) ? input.tags : [],
      published: input.status === "published" || input.published === true,
    },
  });
}

export async function getNewsById(id: string) {
  return prisma.news.findUnique({ where: { id } });
}

export async function getNewsBySlug(slug: string) {
  return prisma.news.findUnique({ where: { slug } });
}

export async function updateNews(id: string, input: any) {
  return prisma.news.update({
    where: { id },
    data: {
      ...input,
      slug: input.slug || slugify(input.title),
      excerpt: input.excerpt || String(input.content).slice(0, 160),
      tags: Array.isArray(input.tags) ? input.tags : [],
      published: input.status === "published" || input.published === true,
    },
  });
}

export async function removeNews(id: string) {
  return prisma.news.delete({ where: { id } });
}
