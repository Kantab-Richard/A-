export type TutorialSection = {
  heading: string;
  body: string;
  exampleTitle: string;
  code: string;
  language: "html" | "css" | "javascript";
};

export type TutorialRecord = {
  id: string;
  title: string;
  slug: string;
  category: string;
  subject: "Mathematics" | "Science" | "English" | "Business" | "Technology" | "General";
  status: "draft" | "published" | "archived";
  description: string;
  level: string;
  duration: string;
  content: TutorialSection[];
  resourceIds: string[];
  references: string[];
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
};
