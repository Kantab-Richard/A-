"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, FolderTree, Pencil, Plus, Save, Sparkles } from "lucide-react";
import { useSession } from "next-auth/react";

import { TextEditor } from "@/components/admin/TextEditor";
import { TopicTreeEditor } from "@/components/admin/TopicTreeEditor";
import { getBackendApiUrl } from "@/lib/backend-api";
import { getCourseTutorialSlug, getDefaultCourseHref } from "@/lib/courses";
import { getTutorialTopics } from "@/lib/tutorial-topics";
import { Course, Tutorial } from "@/types";

function normalizeId<T extends { _id?: unknown; id?: unknown }>(document: T) {
  return {
    ...document,
    _id: String(document._id ?? document.id ?? ""),
  };
}

function createCourseDraft(sortOrder: number): Course {
  return {
    _id: "",
    name: "",
    slug: "",
    href: "",
    description: "",
    sortOrder,
    isActive: true,
  };
}

function createTutorialDraft(course: Course): Tutorial {
  return {
    _id: "",
    title: course.name ? `${course.name} Tutorial` : "",
    slug: course.slug ? `${course.slug}-tutorial` : "",
    category: course.name || "",
    subject: "General",
    status: "draft",
    description: "",
    level: "General",
    duration: "30 mins",
    content: [],
    topics: [],
    resourceIds: [],
    references: [],
  };
}

function hydrateTutorialForEditing(tutorial: Tutorial | null, course: Course): Tutorial {
  if (!tutorial) {
    return createTutorialDraft(course);
  }

  return {
    ...tutorial,
    title: tutorial.title || `${course.name} Tutorial`,
    slug: tutorial.slug || `${course.slug}-tutorial`,
    category: tutorial.category || course.name,
    topics: getTutorialTopics(tutorial),
  };
}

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
    try {
      const text = await response.text();
      if (text.trim().length > 0) {
        return text;
      }
    } catch {
      // Ignore secondary parsing failures.
    }
  }

  return fallback;
}

function findTutorialForCourse(course: Course, tutorials: Tutorial[]) {
  const tutorialSlug = getCourseTutorialSlug(course);
  return (
    tutorials.find((tutorial) => tutorial.slug === tutorialSlug) ??
    tutorials.find((tutorial) => tutorial.category.toLowerCase() === course.name.toLowerCase()) ??
    null
  );
}

export function AdminCoursesManager({
  courses,
  tutorials,
  persistedTutorialSlugs,
}: {
  courses: Course[];
  tutorials: Tutorial[];
  persistedTutorialSlugs: string[];
}) {
  const { data: session } = useSession();
  const [courseItems, setCourseItems] = useState(courses);
  const [tutorialItems, setTutorialItems] = useState(tutorials);
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?._id ?? "__new__");
  const [courseDraft, setCourseDraft] = useState<Course>(
    courses[0] ?? createCourseDraft(courses.length + 1),
  );
  const [tutorialDraft, setTutorialDraft] = useState<Tutorial>(
    courses[0]
      ? hydrateTutorialForEditing(findTutorialForCourse(courses[0], tutorials), courses[0])
      : createTutorialDraft(createCourseDraft(1)),
  );
  const [message, setMessage] = useState<string | null>(null);
  const [isSavingCourse, setIsSavingCourse] = useState(false);
  const [isSavingTutorial, setIsSavingTutorial] = useState(false);
  const [persistedSlugSet, setPersistedSlugSet] = useState(() => new Set(persistedTutorialSlugs));

  const sortedCourses = useMemo(
    () => [...courseItems].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name)),
    [courseItems],
  );
  useEffect(() => {
    setPersistedSlugSet(new Set(persistedTutorialSlugs));
  }, [persistedTutorialSlugs]);

  const isDatabaseBackedOutline = Boolean(tutorialDraft.slug && persistedSlugSet.has(tutorialDraft.slug));

  useEffect(() => {
    if (selectedCourseId === "__new__") {
      setCourseDraft(createCourseDraft(courseItems.length + 1));
      setTutorialDraft(createTutorialDraft(createCourseDraft(courseItems.length + 1)));
      return;
    }

    const selectedCourse = sortedCourses.find((course) => course._id === selectedCourseId);
    if (!selectedCourse) {
      return;
    }

    setCourseDraft(selectedCourse);
    setTutorialDraft(hydrateTutorialForEditing(findTutorialForCourse(selectedCourse, tutorialItems), selectedCourse));
  }, [courseItems.length, selectedCourseId, sortedCourses, tutorialItems]);

  async function saveCourse() {
    if (!session?.accessToken) return;

    const name = courseDraft.name.trim();
    const slug = slugifyCourse(courseDraft.slug || courseDraft.name);

    if (!name) {
      setMessage("Enter a course name before saving.");
      return;
    }

    if (!slug) {
      setMessage("Enter a valid course slug before saving.");
      return;
    }

    const slugTaken = courseItems.some((course) => course.slug === slug && course._id !== courseDraft._id);
    if (slugTaken) {
      setMessage(`A course with the slug "${slug}" already exists. Choose a different slug.`);
      return;
    }

    const payload = {
      name,
      slug,
      href: courseDraft.href.trim() || getDefaultCourseHref(slug),
      description: courseDraft.description ?? "",
      sortOrder: Number(courseDraft.sortOrder ?? 0),
      isActive: courseDraft.isActive,
    };

    setIsSavingCourse(true);
    setMessage(null);

    const response = await fetch(
      getBackendApiUrl(courseDraft._id ? `/admin/courses/${courseDraft._id}` : "/admin/courses"),
      {
        method: courseDraft._id ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      },
    );

    setIsSavingCourse(false);

    if (!response.ok) {
      const backendMessage = await readErrorMessage(
        response,
        "Course details could not be saved yet. Please check the required fields and try again.",
      );
      setMessage(backendMessage);
      return;
    }

    const result = await response.json();
    const savedCourse = normalizeId(result.data) as Course;
    setCourseItems((current) =>
      courseDraft._id
        ? current.map((item) => (item._id === savedCourse._id ? savedCourse : item))
        : [...current, savedCourse],
    );
    setSelectedCourseId(savedCourse._id);
    setCourseDraft(savedCourse);
    setTutorialDraft((current) =>
      current._id
        ? current
        : {
            ...createTutorialDraft(savedCourse),
            description: current.description,
            topics: current.topics,
          },
    );
    setMessage(courseDraft._id ? "Course updated." : "Course created. You can build its table of contents on the right.");
  }

  async function saveTutorialOutline() {
    if (!session?.accessToken) return;

    const selectedCourse = courseDraft._id ? courseDraft : null;
    if (!selectedCourse) {
      setMessage("Save the course first, then add topics and content.");
      return;
    }

    const tutorialSlug = tutorialDraft.slug.trim() || getCourseTutorialSlug(selectedCourse);
    const payload = {
      title: tutorialDraft.title.trim() || `${selectedCourse.name} Tutorial`,
      slug: tutorialSlug,
      category: selectedCourse.name,
      subject: tutorialDraft.subject ?? "General",
      status: tutorialDraft.status ?? "draft",
      description:
        tutorialDraft.description.trim() ||
        `Learn ${selectedCourse.name} through a structured set of topics and subtopics.`,
      level: tutorialDraft.level.trim() || "General",
      duration: tutorialDraft.duration.trim() || "30 mins",
      content: tutorialDraft.content ?? [],
      topics: tutorialDraft.topics ?? [],
      resourceIds: tutorialDraft.resourceIds ?? [],
      references: tutorialDraft.references ?? [],
      tags: [],
    };

    setIsSavingTutorial(true);
    setMessage(null);

    const response = await fetch(
      getBackendApiUrl(tutorialDraft._id ? `/admin/tutorials/${tutorialDraft._id}` : "/admin/tutorials"),
      {
        method: tutorialDraft._id ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      },
    );

    setIsSavingTutorial(false);

    if (!response.ok) {
      setMessage("The course outline could not be saved. Please review the content blocks and try again.");
      return;
    }

    const result = await response.json();
    const savedTutorial = normalizeId(result.data) as Tutorial;
    setTutorialItems((current) =>
      tutorialDraft._id
        ? current.map((item) => (item._id === savedTutorial._id ? savedTutorial : item))
        : [savedTutorial, ...current],
    );
    setTutorialDraft(savedTutorial);
    setPersistedSlugSet((current) => new Set(current).add(savedTutorial.slug));
    setMessage(
      tutorialDraft._id
        ? "Course outline updated successfully."
        : "Course outline saved successfully and is now stored in the database.",
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="surface rounded-[28px] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Courses</h2>
            <p className="mt-2 text-sm text-slate-500">Choose a course to manage its table of contents and lesson content.</p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedCourseId("__new__")}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            New
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {sortedCourses.map((course) => {
            const linkedTutorial = findTutorialForCourse(course, tutorialItems);
            const isActive = course._id === selectedCourseId;

            return (
              <button
                key={course._id}
                type="button"
                onClick={() => setSelectedCourseId(course._id)}
                className={`w-full rounded-[22px] border p-4 text-left transition ${
                  isActive
                    ? "border-[var(--brand)] bg-[var(--surface-muted)] shadow-sm"
                    : "border-[var(--border)] bg-white hover:border-[var(--brand)]/40 dark:bg-slate-950"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-bold">{course.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">{course.slug}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${course.isActive ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                    {course.isActive ? "Active" : "Hidden"}
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-slate-500">{course.description || "No course description yet."}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <FolderTree className="h-3.5 w-3.5" />
                    {(linkedTutorial?.topics?.length ?? 0)} top-level topics
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" />
                    {linkedTutorial ? "Outline ready" : "No outline yet"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <section className="space-y-6">
        <div className="surface rounded-[28px] p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">{courseDraft._id ? `Course details: ${courseDraft.name}` : "Create a new course"}</h2>
              <p className="mt-2 text-sm text-slate-500">
                Define the course tab first. After that, build its topics, subtopics, and lesson content below.
              </p>
            </div>
            <button
              type="button"
              onClick={saveCourse}
              disabled={isSavingCourse}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {isSavingCourse ? "Saving..." : courseDraft._id ? "Update course" : "Create course"}
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">Course name</label>
              <input
                value={courseDraft.name}
                onChange={(event) => {
                  const name = event.target.value;
                  const slug = courseDraft.slug || slugifyCourse(name);
                  setCourseDraft((current) => ({ ...current, name, slug }));
                  setTutorialDraft((current) => ({
                    ...current,
                    title: current.title || (name ? `${name} Tutorial` : ""),
                    category: name,
                    slug: current.slug || (slug ? `${slug}-tutorial` : ""),
                  }));
                }}
                placeholder="HTML"
                className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold">Slug</label>
              <input
                value={courseDraft.slug}
                onChange={(event) => {
                  const slug = slugifyCourse(event.target.value);
                  setCourseDraft((current) => ({ ...current, slug, href: current.href || getDefaultCourseHref(slug) }));
                  setTutorialDraft((current) => ({ ...current, slug: current.slug || `${slug}-tutorial` }));
                }}
                placeholder="html"
                className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold">Navbar href</label>
              <input
                value={courseDraft.href}
                onChange={(event) => setCourseDraft((current) => ({ ...current, href: event.target.value }))}
                placeholder="/tutorials/html-tutorial"
                className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold">Sort order</label>
              <input
                type="number"
                value={courseDraft.sortOrder}
                onChange={(event) => setCourseDraft((current) => ({ ...current, sortOrder: Number(event.target.value || 0) }))}
                className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold">Description</label>
              <TextEditor
                value={courseDraft.description ?? ""}
                onChange={(value) => setCourseDraft((current) => ({ ...current, description: value }))}
                placeholder="Short course description"
              />
            </div>
          </div>
        </div>

        <div className="surface rounded-[28px] p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">Course table of contents</h2>
              <p className="mt-2 text-sm text-slate-500">
                Build the same nested learning outline learners will browse in the sidebar. Add topics, subtopics, sub-subtopics, and the content blocks for each item.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2 text-xs font-semibold">
                <span className={`h-2.5 w-2.5 rounded-full ${isDatabaseBackedOutline ? "bg-emerald-500" : "bg-amber-500"}`} />
                {isDatabaseBackedOutline ? "Database-backed outline" : "Fallback outline ready to save into the database"}
              </div>
            </div>
            <button
              type="button"
              onClick={saveTutorialOutline}
              disabled={isSavingTutorial}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 dark:bg-white dark:text-slate-900"
            >
              <Sparkles className="h-4 w-4" />
              {isSavingTutorial ? "Saving..." : isDatabaseBackedOutline ? "Update outline" : "Save outline to database"}
            </button>
          </div>

          {!courseDraft._id ? (
            <div className="mt-6 rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] p-8 text-center">
              <Pencil className="mx-auto h-8 w-8 text-[var(--brand)]" />
              <p className="mt-4 text-base font-semibold">Save the course first</p>
              <p className="mt-2 text-sm text-slate-500">Once the course exists, you can start adding topics, subtopics, and lesson content.</p>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">Tutorial title</label>
                  <input
                    value={tutorialDraft.title}
                    onChange={(event) => setTutorialDraft((current) => ({ ...current, title: event.target.value }))}
                    placeholder={`${courseDraft.name} Tutorial`}
                    className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">Tutorial slug</label>
                  <input
                    value={tutorialDraft.slug}
                    onChange={(event) => setTutorialDraft((current) => ({ ...current, slug: slugifyCourse(event.target.value) }))}
                    placeholder={`${courseDraft.slug}-tutorial`}
                    className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">Level</label>
                  <input
                    value={tutorialDraft.level}
                    onChange={(event) => setTutorialDraft((current) => ({ ...current, level: event.target.value }))}
                    placeholder="General"
                    className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">Duration</label>
                  <input
                    value={tutorialDraft.duration}
                    onChange={(event) => setTutorialDraft((current) => ({ ...current, duration: event.target.value }))}
                    placeholder="30 mins"
                    className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold">Course introduction</label>
                  <TextEditor
                    value={tutorialDraft.description}
                    onChange={(value) => setTutorialDraft((current) => ({ ...current, description: value }))}
                    placeholder="Introduce the course and explain what learners will cover."
                  />
                </div>
              </div>

              <TopicTreeEditor
                value={tutorialDraft.topics ?? []}
                onChange={(topics) => setTutorialDraft((current) => ({ ...current, topics }))}
              />
            </div>
          )}

          {message ? <p className="mt-4 text-sm font-medium text-[var(--brand)]">{message}</p> : null}
        </div>
      </section>
    </div>
  );
}
