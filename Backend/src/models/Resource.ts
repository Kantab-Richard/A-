export type ResourceRecord = {
  id: string;
  title: string;
  description: string;
  type: "pdf" | "slide";
  fileUrl: string;
  thumbnail?: string | null;
  category: string;
  subject: "Mathematics" | "Science" | "English" | "Business" | "Technology" | "General";
  level?: "BECE" | "WAEC" | "NOVDEC" | "TERTIARY" | null;
  status: "draft" | "published" | "archived";
  year?: number | null;
  tags: string[];
  tutorialId?: string | null;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};
