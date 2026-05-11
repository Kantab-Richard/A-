"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Folder,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";

import { AdminCodeStudio } from "@/components/admin/AdminCodeStudio";
import { CourseStudioRail } from "@/components/admin/CourseStudioRail";
import { getBackendApiUrl } from "@/lib/backend-api";
import { hydrateTutorialForEditing } from "@/lib/course-authoring";
import { Course, TopicNode, Tutorial, TutorialSection } from "@/types";

type CourseAuthoringWorkspaceProps = {
  course: Course;
  tutorial: Tutorial | null;
  isPersisted: boolean;
};

type Selection =
  | { kind: "course" }
  | { kind: "topic"; path: number[] };

function slugifyValue(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createNode(kind: TopicNode["kind"]): TopicNode {
  return {
    title: kind === "topic" ? "New Topic" : "New Subtopic",
    slug: kind === "topic" ? `topic-${Math.random().toString(36).slice(2, 7)}` : `subtopic-${Math.random().toString(36).slice(2, 7)}`,
    kind,
    summary: "",
    children: [],
    sections: [
      {
        heading: kind === "topic" ? "New Topic" : "New Subtopic",
        body: "",
        exampleTitle: "Interactive example",
        code: "<main>\n  <h1>Hello world</h1>\n</main>",
        language: "html",
        files: {
          html: "<main>\n  <h1>Hello world</h1>\n</main>",
          css: "body {\n  font-family: Arial, sans-serif;\n  padding: 32px;\n}",
          javascript: "console.log('ready');",
          python: "print('Hello from Python')",
        },
      },
    ],
  };
}

function getNodeAtPath(nodes: TopicNode[], path: number[]) {
  let currentNodes = nodes;
  let currentNode: TopicNode | null = null;

  for (const index of path) {
    currentNode = currentNodes[index] ?? null;
    if (!currentNode) {
      return null;
    }
    currentNodes = currentNode.children ?? [];
  }

  return currentNode;
}

function updateNodeAtPath(nodes: TopicNode[], path: number[], updater: (node: TopicNode) => TopicNode): TopicNode[] {
  return nodes.map((node, index) => {
    if (index !== path[0]) {
      return node;
    }

    if (path.length === 1) {
      return updater(node);
    }

    return {
      ...node,
      children: updateNodeAtPath(node.children ?? [], path.slice(1), updater),
    };
  });
}

function appendChildNode(nodes: TopicNode[], path: number[] | null, kind: TopicNode["kind"]) {
  if (!path || path.length === 0) {
    return [...nodes, createNode(kind)];
  }

  return updateNodeAtPath(nodes, path, (node) => ({
    ...node,
    children: [...(node.children ?? []), createNode(kind)],
  }));
}

function removeNodeAtPath(nodes: TopicNode[], path: number[]): TopicNode[] {
  return nodes.flatMap((node, index) => {
    if (index !== path[0]) {
      return [node];
    }

    if (path.length === 1) {
      return [];
    }

    return [
      {
        ...node,
        children: removeNodeAtPath(node.children ?? [], path.slice(1)),
      },
    ];
  });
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

function inferChildKind(kind: TopicNode["kind"] | undefined): TopicNode["kind"] {
  if (kind === "sub-subtopic") {
    return "sub-subtopic";
  }

  if (kind === "subtopic") {
    return "sub-subtopic";
  }

  return "subtopic";
}

function TopicTree({
  nodes,
  selected,
  onSelect,
  onAddChild,
  onDelete,
}: {
  nodes: TopicNode[];
  selected: Selection;
  onSelect: (selection: Selection) => void;
  onAddChild: (path: number[], kind: TopicNode["kind"]) => void;
  onDelete: (path: number[]) => void;
}) {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

  function renderNodes(items: TopicNode[], parentPath: number[] = [], depth = 0): React.ReactNode {
    return items.map((node, index) => {
      const path = [...parentPath, index];
      const key = path.join("-");
      const hasChildren = (node.children?.length ?? 0) > 0;
      const open = openMap[key] ?? true;
      const active = selected.kind === "topic" && selected.path.join("-") === key;

      return (
        <div key={`${node.slug}-${key}`} className="space-y-2">
          <div
            className={`group flex items-center gap-2 rounded-2xl px-3 py-2.5 transition ${
              active ? "bg-[#f2f3ff] text-[#4338ca]" : "text-slate-700 hover:bg-[#f8f9ff]"
            }`}
            style={{ marginLeft: depth * 14 }}
          >
            <button
              type="button"
              onClick={() => hasChildren && setOpenMap((current) => ({ ...current, [key]: !open }))}
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100"
            >
              {hasChildren ? (open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />) : <span className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onSelect({ kind: "topic", path })}
              className="flex flex-1 items-start gap-3 text-left"
            >
              <Folder className="mt-1 h-4.5 w-4.5 shrink-0" />
              <div>
                <p className="text-lg font-semibold leading-6">{node.title}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{node.kind ?? "topic"}</p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => onAddChild(path, inferChildKind(node.kind))}
              className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-[0_10px_24px_rgba(148,163,184,0.2)] transition hover:bg-[#eef2ff] hover:text-[#4338ca]"
              title={node.kind === "topic" ? "Add subtopic" : "Add subtopic"}
            >
              <Plus className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(path)}
              className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-rose-500 shadow-[0_10px_24px_rgba(148,163,184,0.2)] transition hover:bg-rose-50"
              title={`Delete ${node.kind ?? "topic"}`}
            >
              <Trash2 className="h-4.5 w-4.5" />
            </button>
          </div>

          {hasChildren && open ? <div className="space-y-1">{renderNodes(node.children ?? [], path, depth + 1)}</div> : null}
        </div>
      );
    });
  }

  return <div className="space-y-2">{renderNodes(nodes)}</div>;
}

export function CourseAuthoringWorkspace({ course, tutorial, isPersisted }: CourseAuthoringWorkspaceProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [draft, setDraft] = useState(() => hydrateTutorialForEditing(tutorial, course));
  const [persisted, setPersisted] = useState(isPersisted);
  const [selection, setSelection] = useState<Selection>({ kind: "course" });
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const activeNode = useMemo(
    () => (selection.kind === "topic" ? getNodeAtPath(draft.topics ?? [], selection.path) : null),
    [draft.topics, selection],
  );

  function updateCurrentNode(updater: (node: TopicNode) => TopicNode) {
    if (selection.kind !== "topic") {
      return;
    }

    setDraft((current) => ({
      ...current,
      topics: updateNodeAtPath(current.topics ?? [], selection.path, updater),
    }));
  }

  function setNodeBody(body: string) {
    updateCurrentNode((node) => {
      const firstSection: TutorialSection = node.sections?.[0] ?? {
        heading: node.title,
        body: "",
        exampleTitle: "",
        code: "",
        language: "html",
      };

      return {
        ...node,
        sections: [{ ...firstSection, heading: node.title, body }, ...(node.sections ?? []).slice(1)],
      };
    });
  }

  function getEditableSection() {
    if (selection.kind === "course") {
      return (
        draft.content?.[0] ?? {
          heading: draft.title || `${course.name} Course`,
          body: draft.description || "",
          exampleTitle: "Course workspace",
          code: "<main>\n  <h1>Hello world</h1>\n</main>",
          language: "html" as const,
          files: {
            html: "<main>\n  <h1>Hello world</h1>\n</main>",
            css: "body {\n  font-family: Arial, sans-serif;\n  padding: 32px;\n}",
            javascript: "console.log('ready');",
            python: "print('Hello from Python')",
          },
        }
      );
    }

    return (
      activeNode?.sections?.[0] ?? {
        heading: activeNode?.title ?? "Untitled section",
        body: activeNode?.summary ?? "",
        exampleTitle: "Interactive example",
        code: "<main>\n  <h1>Hello world</h1>\n</main>",
        language: "html" as const,
        files: {
          html: "<main>\n  <h1>Hello world</h1>\n</main>",
          css: "body {\n  font-family: Arial, sans-serif;\n  padding: 32px;\n}",
          javascript: "console.log('ready');",
          python: "print('Hello from Python')",
        },
      }
    );
  }

  function updateEditableSection(nextSection: TutorialSection) {
    if (selection.kind === "course") {
      setDraft((current) => ({
        ...current,
        description: nextSection.body,
        content: [{ ...nextSection, heading: current.title || nextSection.heading }],
      }));
      return;
    }

    updateCurrentNode((node) => ({
      ...node,
      summary: nextSection.body,
      sections: [{ ...nextSection, heading: node.title }, ...(node.sections ?? []).slice(1)],
    }));
  }

  function addTopic() {
    const nextTopics = appendChildNode(draft.topics ?? [], null, "topic");
    const nextIndex = nextTopics.length - 1;
    setDraft((current) => ({ ...current, topics: nextTopics }));
    setSelection({ kind: "topic", path: [nextIndex] });
  }

  function addChildTopic(path: number[], kind: TopicNode["kind"]) {
    const nextTopics = appendChildNode(draft.topics ?? [], path, kind);
    const parent = getNodeAtPath(nextTopics, path);
    const nextIndex = (parent?.children?.length ?? 1) - 1;
    setDraft((current) => ({ ...current, topics: nextTopics }));
    setSelection({ kind: "topic", path: [...path, nextIndex] });
  }

  function deleteTopic(path: number[]) {
    const confirmed = window.confirm("Delete this topic or subtopic?");
    if (!confirmed) return;

    setDraft((current) => ({
      ...current,
      topics: removeNodeAtPath(current.topics ?? [], path),
    }));
    setSelection({ kind: "course" });
    setMessage("Topic deleted. Save the course page to persist the change.");
  }

  function deleteCourseOutline() {
    const confirmed = window.confirm(`Clear all topics from ${course.name}?`);
    if (!confirmed) return;

    setDraft((current) => ({ ...current, topics: [] }));
    setSelection({ kind: "course" });
    setMessage("All topics removed. Save the course page to persist the change.");
  }

  async function saveOutline() {
    if (!session?.accessToken) return;

    setSaving(true);
    setMessage(null);

    const payload = {
      title: draft.title.trim() || `${course.name} Course`,
      slug: draft.slug.trim() || `${course.slug}-tutorial`,
      category: course.name,
      subject: draft.subject ?? "General",
      status: draft.status ?? "draft",
      description: draft.description,
      level: draft.level || "General",
      duration: draft.duration || "Self-paced",
      content: draft.content ?? [],
      topics: draft.topics ?? [],
      resourceIds: draft.resourceIds ?? [],
      references: draft.references ?? [],
      tags: [],
    };

    const response = await fetch(getBackendApiUrl(draft._id ? `/admin/tutorials/${draft._id}` : "/admin/tutorials"), {
      method: draft._id ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (!response.ok) {
      setMessage(await readErrorMessage(response, "The course page could not be saved yet."));
      return;
    }

    const result = await response.json();
    setDraft((current) => ({ ...current, ...result.data, _id: String(result.data.id ?? result.data._id) }));
    setPersisted(true);
    setMessage(draft._id ? "Course page updated successfully." : "Course page created and stored successfully.");
  }

  const editableSection = getEditableSection();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(125,137,255,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(125,211,252,0.18),transparent_24%),linear-gradient(180deg,#f7fbff_0%,#eef4ff_100%)] px-5 py-5 dark:bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.12),transparent_24%),linear-gradient(180deg,#0b1411_0%,#101a16_100%)]">
      <div className="flex gap-5">
        <CourseStudioRail />

        <div className="flex min-h-[calc(100vh-40px)] flex-1 overflow-hidden rounded-[36px] border border-white/60 bg-white/56 shadow-[0_35px_90px_rgba(91,112,163,0.16)] backdrop-blur dark:border-[#24342c] dark:bg-[#101b17]/88">
          <aside className="flex w-[430px] shrink-0 flex-col border-r border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(244,247,255,0.88))] p-8 dark:border-[#24342c] dark:bg-[linear-gradient(180deg,rgba(16,27,23,0.95),rgba(18,32,26,0.98))]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400 dark:text-slate-500">Book Structure</p>
                <button
                  type="button"
                  onClick={() => router.push("/admin/courses")}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                >
                  <BookOpen className="h-4 w-4" />
                  Back to all courses
                </button>
              </div>
              <button
                type="button"
                onClick={addTopic}
                className="flex h-16 w-16 items-center justify-center rounded-[24px] border border-[#d8def4] bg-white text-slate-700 shadow-[0_18px_44px_rgba(148,163,184,0.22)] transition hover:bg-[#eef2ff] hover:text-[#4338ca] dark:border-[#2a3d33] dark:bg-[#17251f] dark:text-slate-100 dark:hover:bg-[#1d2b24] dark:hover:text-indigo-300"
                title="Create topic"
              >
                <Plus className="h-7 w-7" />
              </button>
            </div>

            <div className="mt-8 rounded-[28px] bg-white/72 p-5 shadow-[0_18px_44px_rgba(148,163,184,0.12)] dark:bg-[#17251f]/90">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setSelection({ kind: "course" })}
                  className={`flex-1 text-left ${selection.kind === "course" ? "text-[#4338ca] dark:text-indigo-300" : "text-slate-900 dark:text-white"}`}
                >
                  <p className="text-[32px] font-black tracking-[-0.05em]">{course.name}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{persisted ? "Database-backed course page" : "Draft course page ready to save"}</p>
                </button>
                <button
                  type="button"
                  onClick={addTopic}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(180deg,#7d89ff,#4f46e5)] text-white shadow-[0_18px_44px_rgba(79,70,229,0.35)]"
                  title="Create topic"
                >
                  <Plus className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={deleteCourseOutline}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-200 bg-white text-rose-500 shadow-[0_18px_44px_rgba(148,163,184,0.16)] dark:border-rose-900/40 dark:bg-[#17251f] dark:text-rose-300"
                  title="Delete all topics"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="thin-scrollbar mt-7 flex-1 overflow-y-auto pr-2">
              <TopicTree
                nodes={draft.topics ?? []}
                selected={selection}
                onSelect={setSelection}
                onAddChild={addChildTopic}
                onDelete={deleteTopic}
              />
            </div>
          </aside>

          <section className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-center justify-between border-b border-white/65 bg-white/62 px-6 py-5 dark:border-[#24342c] dark:bg-[#15231d]/88">
              <div>
                <h1 className="text-2xl font-black tracking-[-0.04em] text-slate-900 dark:text-white">
                  {selection.kind === "course" ? `${course.name} course page` : activeNode?.title ?? "Untitled section"}
                </h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
                  {selection.kind === "course"
                    ? "Build the root course experience and add top-level topics from the left."
                    : `Editing ${activeNode?.kind ?? "topic"} code. Use the + controls in the outline to expand the structure.`}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${persisted ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                  {persisted ? "Stored" : "Draft"}
                </span>
                <button
                  type="button"
                  onClick={saveOutline}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(180deg,#7d89ff,#4f46e5)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_44px_rgba(79,70,229,0.35)] disabled:opacity-60"
                >
                  {saving ? <Sparkles className="h-4 w-4 animate-pulse" /> : <Save className="h-4 w-4" />}
                  {saving ? "Saving..." : "Save course page"}
                </button>
              </div>
            </div>

            <div className="flex flex-1 flex-col overflow-hidden">
              <div className="grid gap-4 border-b border-white/65 bg-white/50 px-6 py-5 lg:grid-cols-[1.1fr_0.9fr] dark:border-[#24342c] dark:bg-[#13201b]/80">
                {selection.kind === "course" ? (
                  <>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Course title</label>
                      <input
                        value={draft.title}
                        onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
                        className="w-full rounded-2xl border border-[#dbe3f3] bg-white px-4 py-3 outline-none dark:border-[#2a3d33] dark:bg-[#0f1815] dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Tutorial slug</label>
                      <input
                        value={draft.slug}
                        onChange={(event) => setDraft((current) => ({ ...current, slug: slugifyValue(event.target.value) }))}
                        className="w-full rounded-2xl border border-[#dbe3f3] bg-white px-4 py-3 outline-none dark:border-[#2a3d33] dark:bg-[#0f1815] dark:text-slate-100"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Topic title</label>
                      <input
                        value={activeNode?.title ?? ""}
                        onChange={(event) =>
                          updateCurrentNode((node) => ({
                            ...node,
                            title: event.target.value,
                            sections: [
                              {
                                heading: event.target.value,
                                body: node.sections?.[0]?.body ?? "",
                                exampleTitle: node.sections?.[0]?.exampleTitle ?? "",
                                code: node.sections?.[0]?.code ?? "",
                                language: node.sections?.[0]?.language ?? "html",
                              },
                              ...(node.sections ?? []).slice(1),
                            ],
                          }))
                        }
                        className="w-full rounded-2xl border border-[#dbe3f3] bg-white px-4 py-3 outline-none dark:border-[#2a3d33] dark:bg-[#0f1815] dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Slug</label>
                      <input
                        value={activeNode?.slug ?? ""}
                        onChange={(event) =>
                          updateCurrentNode((node) => ({
                            ...node,
                            slug: slugifyValue(event.target.value),
                          }))
                        }
                        className="w-full rounded-2xl border border-[#dbe3f3] bg-white px-4 py-3 outline-none dark:border-[#2a3d33] dark:bg-[#0f1815] dark:text-slate-100"
                      />
                    </div>
                  </>
                )}

                <div className="lg:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {selection.kind === "course" ? "Course overview" : "Summary"}
                  </label>
                  <textarea
                    value={selection.kind === "course" ? draft.description : activeNode?.summary ?? ""}
                    onChange={(event) =>
                      selection.kind === "course"
                        ? setDraft((current) => ({ ...current, description: event.target.value }))
                        : updateCurrentNode((node) => ({ ...node, summary: event.target.value }))
                    }
                    rows={3}
                    className="w-full rounded-2xl border border-[#dbe3f3] bg-white px-4 py-3 outline-none dark:border-[#2a3d33] dark:bg-[#0f1815] dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-auto p-6">
                <AdminCodeStudio
                  value={editableSection}
                  onChange={updateEditableSection}
                  accessToken={session?.accessToken}
                />
              </div>
            </div>

            {message ? <div className="border-t border-white/65 bg-white/62 px-6 py-4 text-sm font-medium text-[#4338ca] dark:border-[#24342c] dark:bg-[#15231d]/88 dark:text-indigo-300">{message}</div> : null}
          </section>
        </div>
      </div>
    </div>
  );
}
