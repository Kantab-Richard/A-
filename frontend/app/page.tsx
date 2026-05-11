import Link from "next/link";
import { ArrowRight, BookOpenText, FileText, PlayCircle, Presentation, Search, TerminalSquare } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getResources, getTutorials } from "@/lib/data";
import { getNavbarData } from "@/lib/navbar-data";
import { formatDate } from "@/lib/utils";

const categoryCards = [
  { title: "HTML", href: "/tutorials/html-tutorial", description: "The language for building webpage structure." },
  { title: "CSS", href: "/tutorials/css-tutorial", description: "The styling layer for beautiful layouts." },
  { title: "JavaScript", href: "/tutorials/javascript-tutorial", description: "Add interactivity and app logic." },
  { title: "Python", href: "/tutorials/python-tutorial", description: "Readable programming for automation and data." },
  { title: "SQL", href: "/tutorials/sql-tutorial", description: "Query, analyze, and report from databases." },
];

const skillBands = [
  { name: "HTML", href: "/tutorials/html-tutorial", tone: "bg-[#fff4a3] text-slate-900" },
  { name: "CSS", href: "/tutorials/css-tutorial", tone: "bg-[#d9eee1] text-slate-900" },
  { name: "JavaScript", href: "/tutorials/javascript-tutorial", tone: "bg-[#282a35] text-white" },
  { name: "Python", href: "/tutorials/python-tutorial", tone: "bg-[#96d4d4] text-slate-900" },
  { name: "SQL", href: "/tutorials/sql-tutorial", tone: "bg-[#ffc0c7] text-slate-900" },
];

const quickLinks = [
  { title: "Tutorials", href: "/tutorials/html-tutorial", copy: "Step-by-step lessons with examples and downloadable materials." },
  { title: "References", href: "/references", copy: "Fast lookups for tags, properties, and JavaScript methods." },
  { title: "Exercises", href: "/editor", copy: "Practice in a live editor with instant output rendering." },
  { title: "Resources", href: "/resources/resource-html-pdf", copy: "Open PDFs and PowerPoint decks from the same learning flow." },
];

const appHighlights = [
  { title: "News App", href: "/news", copy: "Education, technology, and campus news with search and filters." },
  { title: "Quiz App", href: "/apps/quiz", copy: "Instant MCQ scoring with compact practice flow." },
  { title: "CBT Simulator", href: "/apps/cbt", copy: "Countdown timer and submission flow like real exam software." },
  { title: "Exam Practice", href: "/exams", copy: "Past questions filtered by level, subject, and year." },
  { title: "Scientific Calculator", href: "/apps/calculator", copy: "A responsive exam-ready math helper." },
  { title: "Typing Speed Test", href: "/apps/typing-test", copy: "Build digital fluency for CBT and coding." },
  { title: "AI Tutor", href: "/apps/ai-tutor", copy: "Ask smart questions and get guided explanations." },
];

export default async function HomePage() {
  const [tutorials, resources, navbarData] = await Promise.all([getTutorials(), getResources(), getNavbarData()]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />

      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <section className="overflow-hidden rounded-[36px] border border-[var(--border)] bg-[linear-gradient(135deg,#0b1c17_0%,#0f2f25_45%,#0a241d_100%)] px-6 py-10 text-white lg:px-10 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200">Learn to code</p>
              <h1 className="max-w-2xl text-4xl font-black leading-tight lg:text-7xl">
                Build skills with a W3Schools-style learning platform.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-emerald-50/85 lg:text-lg">
                Explore guided tutorials, live code experiments, searchable references, practice quizzes, and resource libraries
                for PDFs and slide decks.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/editor" className="rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white">
                  Start Coding
                </Link>
                <Link href="/references" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold">
                  Browse References
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: BookOpenText, label: "Interactive tutorials", copy: "Structured lessons with live examples." },
                { icon: PlayCircle, label: "Try it Yourself editor", copy: "Monaco-powered split-screen sandbox." },
                { icon: FileText, label: "PDF learning packs", copy: "Downloadable notes and printable workbooks." },
                { icon: Presentation, label: "Slide viewer", copy: "Open and embed classroom deck resources." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur">
                    <Icon className="h-7 w-7 text-emerald-300" />
                    <h2 className="mt-4 text-xl font-bold">{item.label}</h2>
                    <p className="mt-2 text-sm leading-6 text-emerald-50/75">{item.copy}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="surface rounded-[32px] p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[var(--brand)]">Popular tutorials</p>
                <h2 className="mt-2 text-3xl font-bold">Start where most learners begin</h2>
              </div>
              <Link href="/references" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)]">
                Explore docs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {categoryCards.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-muted)] p-5 transition hover:-translate-y-1 hover:border-[var(--brand)]"
                >
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="surface rounded-[32px] p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[var(--brand-soft)] p-3 text-[var(--brand)]">
                <Search className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--brand)]">Recently uploaded</p>
                <h2 className="text-2xl font-bold">Files for self-paced study</h2>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {resources.slice(0, 4).map((resource) => (
                <Link
                  key={resource._id}
                  href={`/resources/${resource._id}`}
                  className="flex items-start justify-between rounded-[24px] bg-[var(--surface-muted)] p-4 transition hover:bg-[var(--brand-soft)]"
                >
                  <div>
                    <p className="font-semibold">{resource.title}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{resource.description}</p>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    <p>{resource.type.toUpperCase()}</p>
                    <p>{formatDate(resource.createdAt)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 overflow-hidden rounded-[32px] bg-[#282a35] px-6 py-8 text-white">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-200">Explore top subjects</p>
              <h2 className="mt-2 text-3xl font-black lg:text-4xl">Learn by language, just like the W3Schools front page rhythm.</h2>
            </div>
            <Link href="/references" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold">
              View all paths
            </Link>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {skillBands.map((band) => (
              <Link
                key={band.name}
                href={band.href}
                className={`${band.tone} rounded-[30px] px-6 py-8 transition hover:scale-[1.01]`}
              >
                <h3 className="text-4xl font-black">{band.name}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 opacity-80">
                  Start with structured walkthroughs, examples, references, quizzes, and attached study files.
                </p>
                <span className="mt-5 inline-flex rounded-full bg-black/10 px-4 py-2 text-xs font-bold tracking-[0.2em]">
                  LEARN {band.name.toUpperCase()}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="surface rounded-[32px] p-6">
            <p className="text-sm font-semibold text-[var(--brand)]">Quick access</p>
            <h2 className="mt-2 text-3xl font-bold">Tutorials, references, exercises, and files in one strip.</h2>
            <div className="mt-6 space-y-3">
              {quickLinks.map((item) => (
                <Link key={item.title} href={item.href} className="block rounded-[24px] bg-[var(--surface-muted)] p-5 transition hover:bg-[var(--brand-soft)]">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl font-bold">{item.title}</h3>
                    <ArrowRight className="h-4 w-4 text-[var(--brand)]" />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.copy}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="surface rounded-[32px] p-6">
            <p className="text-sm font-semibold text-[var(--brand)]">Code game plan</p>
            <h2 className="mt-2 text-3xl font-bold">A front-page learning loop inspired by W3Schools.</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                { icon: BookOpenText, title: "Read a tutorial", copy: "Open a language page, follow the explanations, and inspect examples." },
                { icon: TerminalSquare, title: "Try the editor", copy: "Launch the split-screen Monaco workspace from each lesson block." },
                { icon: FileText, title: "Open resources", copy: "Read PDFs or slide decks attached to tutorials or shared globally." },
                { icon: PlayCircle, title: "Check understanding", copy: "Finish with quiz prompts and repeat with another subject band." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-[24px] bg-[var(--surface-muted)] p-5">
                    <Icon className="h-6 w-6 text-[var(--brand)]" />
                    <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.copy}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="surface rounded-[32px] p-6">
            <p className="text-sm font-semibold text-[var(--brand)]">Featured tutorials</p>
            <div className="mt-5 space-y-4">
              {tutorials.slice(0, 3).map((tutorial) => (
                <Link key={tutorial._id} href={`/tutorials/${tutorial.slug}`} className="block rounded-[24px] bg-[var(--surface-muted)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-2xl font-bold">{tutorial.title}</h3>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{tutorial.duration}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{tutorial.description}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="surface rounded-[32px] p-6">
            <p className="text-sm font-semibold text-[var(--brand)]">Why learners keep coming back</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                { value: "350+", label: "Structured code snippets" },
                { value: "120+", label: "Reference entries" },
                { value: "40+", label: "Upload-ready resources" },
                { value: "24/7", label: "Self-paced access" },
              ].map((item) => (
                <div key={item.label} className="rounded-[24px] bg-[var(--surface-muted)] p-5">
                  <p className="text-4xl font-black text-[var(--brand)]">{item.value}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 surface rounded-[32px] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--brand)]">App ecosystem</p>
              <h2 className="mt-2 text-3xl font-bold">Learning apps, exam tools, resources, and smart study utilities.</h2>
            </div>
            <Link href="/apps" className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
              Open All Apps
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {appHighlights.map((item) => (
              <Link key={item.title} href={item.href} className="rounded-[24px] bg-[var(--surface-muted)] p-5 transition hover:-translate-y-1 hover:border-[var(--brand)]">
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.copy}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
