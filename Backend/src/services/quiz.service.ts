import { prisma } from "../lib/prisma.js";

export function listQuizzesByTutorial(tutorialId: string) {
  return prisma.quiz.findMany({ where: { tutorialId } });
}
