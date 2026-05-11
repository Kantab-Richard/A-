export type NewsRecord = {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: "WAEC" | "BECE" | "NOVDEC" | "TERTIARY" | "TECH" | "CAMPUS";
  subject: "Mathematics" | "Science" | "English" | "Business" | "Technology" | "General";
  level?: "BECE" | "WAEC" | "NOVDEC" | "TERTIARY" | null;
  status: "draft" | "published" | "archived";
  image: string;
  author: string;
  published: boolean;
  views: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
};
