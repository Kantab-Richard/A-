import { z } from "zod";

export const newsSchema = z.object({
  body: z.object({
    title: z.string().min(5),
    slug: z.string().optional(),
    content: z.string().min(20),
    excerpt: z.string().optional(),
    category: z.enum(["WAEC", "BECE", "NOVDEC", "TERTIARY", "TECH", "CAMPUS"]),
    image: z.string().url(),
    author: z.string().min(2),
    published: z.boolean().optional(),
    tags: z.array(z.string()).default([]),
  }),
});
