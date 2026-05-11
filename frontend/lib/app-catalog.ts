import {
  Award,
  BookOpenText,
  Brain,
  Calculator,
  FileText,
  Flame,
  FolderSearch2,
  Gauge,
  GraduationCap,
  Library,
  ListChecks,
  Mic,
  Newspaper,
  NotebookPen,
  Presentation,
  Search,
  Sparkles,
  TabletSmartphone,
  Timer,
  TrendingUp,
  UserRound,
} from "lucide-react";

export const appGroups = [
  {
    title: "Core Learning Apps",
    items: [
      { name: "Code Editor", href: "/apps/editor", icon: Calculator, description: "Monaco-powered editor with HTML, CSS, and JS preview." },
      { name: "Tutorial Viewer", href: "/apps/tutorial-viewer", icon: BookOpenText, description: "Lesson flow with code blocks and Try it Yourself links." },
      { name: "Reference Lookup", href: "/apps/reference-lookup", icon: Search, description: "Fast HTML, CSS, and JS reference search." },
    ],
  },
  {
    title: "Exam & Practice Apps",
    items: [
      { name: "Quiz App", href: "/apps/quiz", icon: ListChecks, description: "MCQ practice with scoring and timer support." },
      { name: "Exam Practice", href: "/exams", icon: NotebookPen, description: "Past questions organized by level, subject, and year." },
      { name: "CBT Simulator", href: "/apps/cbt", icon: TabletSmartphone, description: "Timed computer-based testing experience." },
      { name: "Performance Tracker", href: "/apps/performance", icon: Gauge, description: "Spot weak areas and monitor score trends." },
    ],
  },
  {
    title: "Resource Apps",
    items: [
      { name: "PDF Viewer", href: "/apps/pdf-viewer", icon: FileText, description: "Open, zoom, and download study PDFs." },
      { name: "Slides Viewer", href: "/apps/slides-viewer", icon: Presentation, description: "Present PowerPoint learning decks inline." },
      { name: "Resource Library", href: "/apps/resource-library", icon: Library, description: "Filter and search PDFs and slides by level." },
    ],
  },
  {
    title: "Utility Apps",
    items: [
      { name: "Scientific Calculator", href: "/apps/calculator", icon: Calculator, description: "Advanced math helper for WAEC and tertiary study." },
      { name: "GPA Calculator", href: "/apps/gpa", icon: GraduationCap, description: "Calculate semester GPA from course grades." },
      { name: "Grade Predictor", href: "/apps/grade-predictor", icon: TrendingUp, description: "Estimate what score is needed to pass." },
      { name: "Study Timer", href: "/apps/study-timer", icon: Timer, description: "Pomodoro focus sessions and break cycles." },
    ],
  },
  {
    title: "Skill-Building Apps",
    items: [
      { name: "Typing Speed Test", href: "/apps/typing-test", icon: Sparkles, description: "Measure words per minute and accuracy." },
      { name: "Coding Challenge", href: "/apps/coding-challenges", icon: Brain, description: "Short programming tasks with hints." },
      { name: "Flashcards", href: "/apps/flashcards", icon: Award, description: "Memorize definitions, formulas, and concepts." },
    ],
  },
  {
    title: "User & Discovery Apps",
    items: [
      { name: "News App", href: "/news", icon: Newspaper, description: "Education, technology, and campus news with search and filters." },
      { name: "Profile Dashboard", href: "/apps/profile", icon: UserRound, description: "Progress, recommendations, and saved content." },
      { name: "Bookmark App", href: "/apps/bookmarks", icon: FolderSearch2, description: "Quick access to saved tutorials and resources." },
      { name: "Recommendations", href: "/apps/recommendations", icon: Sparkles, description: "Smart next-step guidance for each learner." },
      { name: "Global Search", href: "/apps/search", icon: Search, description: "Search tutorials, exams, files, and tools." },
      { name: "Trending Content", href: "/apps/trending", icon: Flame, description: "See what learners view and download most." },
    ],
  },
  {
    title: "Advanced Apps",
    items: [
      { name: "AI Tutor", href: "/apps/ai-tutor", icon: Brain, description: "Ask for explanations, hints, and summaries." },
      { name: "Voice Learning", href: "/apps/ai-tutor", icon: Mic, description: "Read notes aloud and support revision listening." },
      { name: "PWA Install", href: "/apps/ai-tutor", icon: TabletSmartphone, description: "Ship an app-like installable learning experience." },
    ],
  },
];

export const examLevels = [
  { slug: "bece", label: "BECE", description: "Junior high practice and revision sets." },
  { slug: "waec", label: "WAEC", description: "Senior high past questions and timed prep." },
  { slug: "novdec", label: "NOVDEC", description: "Resit exam preparation with subject filters." },
  { slug: "tertiary", label: "Tertiary", description: "University and college-focused tools and assessments." },
];

export const examSubjects = [
  { subject: "Mathematics", year: 2024, difficulty: "High" },
  { subject: "English Language", year: 2023, difficulty: "Medium" },
  { subject: "Integrated Science", year: 2022, difficulty: "Medium" },
  { subject: "Social Studies", year: 2021, difficulty: "Low" },
];
