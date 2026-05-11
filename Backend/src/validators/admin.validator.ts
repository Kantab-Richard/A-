import { z } from "zod";

const subjectEnum = z.enum(["Mathematics", "Science", "English", "Business", "Technology", "General"]);
const levelEnum = z.enum(["BECE", "WAEC", "NOVDEC", "TERTIARY"]);
const statusEnum = z.enum(["draft", "published", "archived"]);
const tutorialSectionSchema = z.object({
  heading: z.string().min(1),
  body: z.string().default(""),
  exampleTitle: z.string().default(""),
  code: z.string().default(""),
  language: z.enum(["html", "css", "javascript", "python"]),
  runtimeOutput: z.string().optional(),
  files: z
    .object({
      html: z.string().optional(),
      css: z.string().optional(),
      javascript: z.string().optional(),
      python: z.string().optional(),
    })
    .optional(),
});

const topicNodeSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(1),
  kind: z.enum(["topic", "subtopic", "sub-subtopic"]).optional(),
  summary: z.string().optional(),
  sections: z.array(tutorialSectionSchema).default([]),
  children: z.array(z.any()).default([]),
});

export const adminUserUpdateSchema = z.object({
  body: z.object({
    role: z.enum(["admin", "editor", "student", "user"]).optional(),
    status: z.enum(["active", "suspended"]).optional(),
  }),
});

export const adminCourseSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    slug: z.string().optional(),
    href: z.string().min(1),
    description: z.string().optional(),
    sortOrder: z.number().int().min(0).optional(),
    isActive: z.boolean().optional(),
  }),
});

export const adminTutorialSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    slug: z.string().optional(),
    category: z.string().min(2),
    subject: subjectEnum.optional(),
    status: statusEnum.optional(),
    description: z.string().min(10),
    level: z.string().min(2),
    duration: z.string().min(2),
    content: z.array(tutorialSectionSchema).default([]),
    topics: z.array(topicNodeSchema).default([]),
    resourceIds: z.array(z.string()).default([]),
    references: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
  }),
});

export const adminResourceSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    type: z.enum(["pdf", "slide"]),
    fileUrl: z.string().url(),
    thumbnail: z.string().url().optional().or(z.literal("")),
    category: z.string().min(2),
    subject: subjectEnum.optional(),
    level: levelEnum.optional(),
    status: statusEnum.optional(),
    year: z.number().int().optional(),
    tutorialId: z.string().optional(),
    createdBy: z.string().min(2),
    tags: z.array(z.string()).default([]),
  }),
});

export const adminNewsSchema = z.object({
  body: z.object({
    title: z.string().min(5),
    slug: z.string().optional(),
    content: z.string().min(20),
    excerpt: z.string().optional(),
    category: z.enum(["WAEC", "BECE", "NOVDEC", "TERTIARY", "TECH", "CAMPUS"]),
    subject: subjectEnum.optional(),
    level: levelEnum.optional(),
    status: statusEnum.optional(),
    image: z.string().url(),
    author: z.string().min(2),
    published: z.boolean().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const adminQuizSchema = z.object({
  body: z.object({
    tutorialId: z.string().min(2),
    level: levelEnum.optional(),
    subject: subjectEnum.optional(),
    status: statusEnum.optional(),
    question: z.string().min(5),
    options: z.array(z.string().min(1)).min(2),
    answer: z.string().min(1),
    explanation: z.string().min(5),
  }),
});

export const adminExamSchema = z.object({
  body: z.object({
    title: z.string().min(5),
    slug: z.string().optional(),
    subject: subjectEnum,
    level: levelEnum,
    category: z.literal("exam").default("exam"),
    status: statusEnum.optional(),
    tags: z.array(z.string()).default([]),
    year: z.number().int().min(2000),
    durationMinutes: z.number().int().min(5),
    description: z.string().min(10),
    questions: z
      .array(
        z.object({
          prompt: z.string().min(5),
          options: z.array(z.string()).default([]),
          answer: z.string().min(1),
          type: z.enum(["mcq", "theory"]).default("mcq"),
        }),
      )
      .default([]),
  }),
});

export const adminAppUpdateSchema = z.object({
  body: z.object({
    visibility: z.enum(["active", "hidden", "disabled"]),
    description: z.string().min(10).optional(),
  }),
});

export const adminPythonRunSchema = z.object({
  body: z.object({
    code: z.string().min(1),
  }),
});
