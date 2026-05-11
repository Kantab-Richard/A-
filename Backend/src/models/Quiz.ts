export type QuizRecord = {
  id: string;
  tutorialId: string;
  level?: "BECE" | "WAEC" | "NOVDEC" | "TERTIARY" | null;
  subject: "Mathematics" | "Science" | "English" | "Business" | "Technology" | "General";
  status: "draft" | "published" | "archived";
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  createdAt: Date;
  updatedAt: Date;
};
