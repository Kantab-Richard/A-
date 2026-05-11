"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowRight, BookOpen, Plus, Sparkles, Trash2 } from "lucide-react";

import { CourseStudioRail } from "@/components/admin/CourseStudioRail";
import { getBackendApiUrl } from "@/lib/backend-api";
import { countTopicNodes, findTutorialForCourse, getCourseArt } from "@/lib/course-authoring";
import { getDefaultCourseHref } from "@/lib/courses";
import { Course, Tutorial } from "@/types";

function slugifyCourse(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function readErrorMessage(response: Response, fallback: string) {
  try {
    const payload = await response.json();
    if (typeof payload?.message === "string" && payload.message.trim().length > 0) {
      return payload.message;
    }
  } catch {
    // ignore
  }

  return fallback;
}

export function CourseLibraryClient({
  courses,
  tutorials,
}: {
  courses: Course[];
  tutorials: Tutorial[];
}) {
  const router = useRouter();
  const { data: session } = useSession();
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: "", slug: "", description: "" });
  const [message, setMessage] = useState<string | null>(null);
  const sortedCourses = useMemo(
    () => [...courses].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name)),
    [courses],
  );

  async function archiveCourse(course: Course) {
    if (!session?.accessToken) return;

    const confirmed = window.confirm(`Archive ${course.name}?`);
    if (!confirmed) return;

    setMessage(null);

    const response = await fetch(getBackendApiUrl(`/admin/courses/${course._id}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    if (!response.ok) {
      setMessage(await readErrorMessage(response, "This course could not be deleted yet."));
      return;
    }

    router.refresh();
  }

  async function createCourse() {
    if (!session?.accessToken) return;

    const name = form.name.trim();
    const slug = slugifyCourse(form.slug || form.name);

    if (!name) {
      setMessage("Enter a course name to continue.");
      return;
    }

    if (!slug) {
      setMessage("Enter a valid course slug to continue.");
      return;
    }

    if (sortedCourses.some((course) => course.slug === slug)) {
      setMessage(`A course with the slug "${slug}" already exists.`);
      return;
    }

    setCreating(true);
    setMessage(null);

    const response = await fetch(getBackendApiUrl("/admin/courses"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({
        name,
        slug,
        href: getDefaultCourseHref(slug),
        description: form.description,
        sortOrder: sortedCourses.length + 1,
        isActive: true,
      }),
    });

    setCreating(false);

    if (!response.ok) {
      setMessage(await readErrorMessage(response, "This course could not be created yet."));
      return;
    }

    router.push(`/admin/courses/${slug}`);
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(125,137,255,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(125,211,252,0.18),transparent_24%),linear-gradient(180deg,#f7fbff_0%,#eef4ff_100%)] px-5 py-5 dark:bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.12),transparent_24%),linear-gradient(180deg,#0b1411_0%,#101a16_100%)]">
      <div className="flex gap-5">
        <CourseStudioRail />

        <div className="flex-1 rounded-[36px] border border-white/60 bg-white/54 p-7 shadow-[0_35px_90px_rgba(91,112,163,0.16)] backdrop-blur dark:border-[#24342c] dark:bg-[#101b17]/88">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400 dark:text-slate-500">Book Studio</p>
              <h1 className="mt-3 text-5xl font-black tracking-[-0.05em] text-slate-900 dark:text-white">All Courses</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-500 dark:text-slate-300">
                Build courses like authored books. Create a course, then open its dedicated writing studio to add topics, subtopics, and long-form content.
              </p>
            </div>

            <div className="w-full max-w-[420px] rounded-[32px] border border-white/70 bg-white/88 p-5 shadow-[0_18px_50px_rgba(91,112,163,0.14)] dark:border-[#24342c] dark:bg-[#15231d]">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(180deg,#7d89ff,#4f46e5)] text-white shadow-[0_18px_44px_rgba(79,70,229,0.35)]">
                  <Plus className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">Create New Course</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-300">Start a fresh authoring space and jump straight into the course page.</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <input
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      name: event.target.value,
                      slug: current.slug || slugifyCourse(event.target.value),
                    }))
                  }
                  placeholder="Authoring Books"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-300 focus:bg-white dark:border-[#2a3d33] dark:bg-[#0f1815] dark:text-slate-100 dark:focus:bg-[#13201b]"
                />
                <input
                  value={form.slug}
                  onChange={(event) => setForm((current) => ({ ...current, slug: slugifyCourse(event.target.value) }))}
                  placeholder="authoring-books"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-300 focus:bg-white dark:border-[#2a3d33] dark:bg-[#0f1815] dark:text-slate-100 dark:focus:bg-[#13201b]"
                />
                <textarea
                  value={form.description}
                  onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                  rows={3}
                  placeholder="Describe what this course will teach."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-300 focus:bg-white dark:border-[#2a3d33] dark:bg-[#0f1815] dark:text-slate-100 dark:focus:bg-[#13201b]"
                />
                <button
                  type="button"
                  onClick={createCourse}
                  disabled={creating}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(180deg,#7d89ff,#4f46e5)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_44px_rgba(79,70,229,0.35)] disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4" />
                  {creating ? "Creating..." : "Create course and open studio"}
                </button>
                {message ? <p className="text-sm font-medium text-rose-600 dark:text-rose-300">{message}</p> : null}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {sortedCourses.map((course) => {
              const tutorial = findTutorialForCourse(course, tutorials);
              const art = getCourseArt(course.slug);
              const topicCount = countTopicNodes(tutorial?.topics ?? []);

              return (
                <article
                  key={course._id}
                  className="group overflow-hidden rounded-[28px] border border-white/80 bg-white text-left shadow-[0_20px_60px_rgba(91,112,163,0.14)] transition hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(91,112,163,0.22)] dark:border-[#24342c] dark:bg-[#15231d]"
                >
                  <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${art.palette}`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.75),transparent_22%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.65),transparent_20%)]" />
                    <div className="absolute left-5 top-5 rounded-full bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.24em] text-slate-500 dark:bg-[#101b17]/80 dark:text-slate-300">
                      {art.title}
                    </div>
                    <div className={`absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl ${art.accent} text-lg font-black text-white shadow-lg`}>
                      {art.motif}
                    </div>
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-200">
                        <BookOpen className="h-4 w-4" />
                        {topicCount || 0} outline items
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 p-5">
                    <div>
                      <h3 className="text-3xl font-black tracking-[-0.04em] text-slate-900 dark:text-white">{course.name}</h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500 dark:text-slate-300">
                        {course.description || "Open the studio to shape the structure, chapters, and written content for this course."}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-500 dark:text-slate-300">
                      <button
                        type="button"
                        onClick={() => router.push(`/admin/courses/${course.slug}`)}
                        className="inline-flex items-center gap-2 text-indigo-600"
                      >
                        <span>{tutorial ? "Open studio" : "Create outline"}</span>
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </button>
                      <button
                        type="button"
                        onClick={() => archiveCourse(course)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-rose-200 text-rose-500 transition hover:bg-rose-50 dark:border-rose-900/40 dark:text-rose-300 dark:hover:bg-rose-950/30"
                        title={`Delete ${course.name}`}
                        aria-label={`Delete ${course.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
