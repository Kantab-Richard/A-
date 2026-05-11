import { prisma } from "../lib/prisma.js";

export function listResources() {
  return prisma.resource.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export function getResourceById(id: string) {
  return prisma.resource.findUnique({ where: { id } });
}
