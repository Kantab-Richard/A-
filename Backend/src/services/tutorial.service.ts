import { prisma } from "../lib/prisma.js";

export function listTutorials() {
  return prisma.tutorial.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export function getTutorialBySlug(slug: string) {
  return prisma.tutorial.findUnique({ where: { slug } });
}
