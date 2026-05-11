export type ResourceType = "pdf" | "slide";
export type UserRole = "admin" | "editor" | "student" | "user";
export type NewsCategory = "WAEC" | "BECE" | "NOVDEC" | "TERTIARY" | "TECH" | "CAMPUS";
export type PublishStatus = "draft" | "published" | "archived";
export type EducationLevel = "BECE" | "WAEC" | "NOVDEC" | "TERTIARY";
export type SubjectArea = "Mathematics" | "Science" | "English" | "Business" | "Technology" | "General";

export type Course = {
  _id: string;
  name: string;
  slug: string;
  href: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
};

export type TutorialSection = {
  heading: string;
  body: string;
  exampleTitle: string;
  code: string;
  language: "html" | "css" | "javascript" | "python";
  runtimeOutput?: string;
  files?: {
    html?: string;
    css?: string;
    javascript?: string;
    python?: string;
  };
};

export type TopicNode = {
  title: string;
  slug: string;
  kind?: "topic" | "subtopic" | "sub-subtopic";
  summary?: string;
  children?: TopicNode[];
  sections?: TutorialSection[];
};

export type Tutorial = {
  _id: string;
  title: string;
  slug: string;
  category: string;
  subject?: SubjectArea;
  status?: PublishStatus;
  description: string;
  level: string;
  duration: string;
  content: TutorialSection[];
  topics?: TopicNode[];
  resourceIds: string[];
  references: string[];
};

export type TutorialSearchItem = {
  _id: string;
  title: string;
  slug: string;
  category: string;
};

export type Resource = {
  _id: string;
  title: string;
  description: string;
  type: ResourceType;
  fileUrl: string;
  thumbnail?: string;
  category: string;
  subject?: SubjectArea;
  level?: EducationLevel;
  status?: PublishStatus;
  year?: number;
  tutorialId?: string;
  createdBy: string;
  createdAt: string;
};

export type Quiz = {
  _id: string;
  tutorialId: string;
  level?: EducationLevel;
  subject?: SubjectArea;
  status?: PublishStatus;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type AppUser = {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  status?: "active" | "suspended";
  image?: string;
};

export type NewsArticle = {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: NewsCategory;
  subject?: SubjectArea;
  level?: EducationLevel;
  status?: PublishStatus;
  image: string;
  author: string;
  published: boolean;
  views: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export type ExamQuestion = {
  prompt: string;
  options: string[];
  answer: string;
  type: "mcq" | "theory";
};

export type Exam = {
  _id: string;
  title: string;
  slug: string;
  subject: SubjectArea;
  level: EducationLevel;
  category: "exam";
  status: PublishStatus;
  tags: string[];
  year: number;
  durationMinutes: number;
  description: string;
  questions: ExamQuestion[];
};

export type AppModule = {
  _id: string;
  name: string;
  key: string;
  description: string;
  visibility: "active" | "hidden" | "disabled";
  category: string;
};

export type AnalyticsSnapshot = {
  totalUsers: number;
  totalTutorials: number;
  totalExams: number;
  totalNewsArticles: number;
  totalResources: number;
  activeUsersToday: number;
  mostViewedContent: string;
  userGrowth: Array<{ label: string; users: number }>;
  examPerformance: Array<{ label: string; score: number }>;
  appUsage: Array<{ label: string; value: number }>;
};
