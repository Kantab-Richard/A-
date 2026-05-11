export type ExamQuestion = {
  prompt: string;
  options: string[];
  answer: string;
  type: "mcq" | "theory";
};

export type ExamRecord = {
  id: string;
  title: string;
  slug: string;
  subject: "Mathematics" | "Science" | "English" | "Business" | "Technology" | "General";
  level: "BECE" | "WAEC" | "NOVDEC" | "TERTIARY";
  category: string;
  status: "draft" | "published" | "archived";
  tags: string[];
  year: number;
  durationMinutes: number;
  description: string;
  questions: ExamQuestion[];
  createdAt: Date;
  updatedAt: Date;
};
