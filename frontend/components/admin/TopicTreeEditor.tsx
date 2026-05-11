"use client";

import { Plus, Trash2 } from "lucide-react";

import { TopicNode, TutorialSection } from "@/types";

type TopicTreeEditorProps = {
  value: TopicNode[];
  onChange: (value: TopicNode[]) => void;
};

function slugifyTopic(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createTopicNode(): TopicNode {
  return {
    title: "",
    slug: "",
    kind: "topic",
    summary: "",
    children: [],
    sections: [],
  };
}

function createSection(): TutorialSection {
  return {
    heading: "",
    body: "",
    exampleTitle: "",
    code: "",
    language: "html",
  };
}

function getAllowedChildKinds(kind: TopicNode["kind"]) {
  if (kind === "sub-subtopic") {
    return ["sub-subtopic"] as const;
  }

  if (kind === "subtopic") {
    return ["sub-subtopic"] as const;
  }

  return ["subtopic", "sub-subtopic"] as const;
}

function getDefaultChildKind(kind: TopicNode["kind"]) {
  return getAllowedChildKinds(kind)[0];
}

function updateNode(nodes: TopicNode[], path: number[], updater: (node: TopicNode) => TopicNode): TopicNode[] {
  return nodes.map((node, index) => {
    if (index !== path[0]) {
      return node;
    }

    if (path.length === 1) {
      return updater(node);
    }

    return {
      ...node,
      children: updateNode(node.children ?? [], path.slice(1), updater),
    };
  });
}

function removeNode(nodes: TopicNode[], path: number[]): TopicNode[] {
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
        children: removeNode(node.children ?? [], path.slice(1)),
      },
    ];
  });
}

function TopicBranch({
  node,
  path,
  onChange,
  onRemove,
}: {
  node: TopicNode;
  path: number[];
  onChange: (path: number[], nextNode: TopicNode) => void;
  onRemove: (path: number[]) => void;
}) {
  const childKindOptions = getAllowedChildKinds(node.kind ?? (path.length === 1 ? "topic" : "subtopic"));
  const addChildKind = childKindOptions[0];

  return (
    <div className="space-y-3 rounded-[22px] border border-[var(--border)] bg-[var(--surface-muted)] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--brand)]">
          {path.length === 1 ? "Topic" : "Subtopic"}
        </p>
        <button
          type="button"
          onClick={() => onRemove(path)}
          className="inline-flex items-center gap-2 rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold">Node type</label>
          <select
            value={node.kind ?? (path.length === 1 ? "topic" : "subtopic")}
            onChange={(event) =>
              onChange(path, {
                ...node,
                kind: event.target.value as TopicNode["kind"],
              })
            }
            className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
          >
            <option value="topic">Topic</option>
            <option value="subtopic">Subtopic</option>
            <option value="sub-subtopic">Sub-subtopic</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold">Title</label>
          <input
            value={node.title}
            onChange={(event) => {
              const title = event.target.value;
              onChange(path, {
                ...node,
                title,
                slug: node.slug || slugifyTopic(title),
              });
            }}
            placeholder="HTML Forms"
            className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold">Slug</label>
          <input
            value={node.slug}
            onChange={(event) => onChange(path, { ...node, slug: slugifyTopic(event.target.value) })}
            placeholder="html-forms"
            className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold">Summary</label>
        <textarea
          value={node.summary ?? ""}
          onChange={(event) => onChange(path, { ...node, summary: event.target.value })}
          rows={3}
          placeholder="Short explanation for this topic or subtopic."
          className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
        />
      </div>

      <div className="space-y-3 rounded-[20px] border border-[var(--border)] bg-white p-4 dark:bg-slate-950">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold">Topic content</h4>
            <p className="mt-1 text-xs text-slate-500">Write the learning content that should appear when this item is opened.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange(path, {
                ...node,
                sections: [...(node.sections ?? []), createSection()],
              })
            }
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold"
          >
            <Plus className="h-3.5 w-3.5" />
            Add content block
          </button>
        </div>

        {(node.sections ?? []).map((section, sectionIndex) => (
          <div key={`${node.slug || "section"}-${sectionIndex}`} className="space-y-3 rounded-[18px] border border-[var(--border)] bg-[var(--surface-muted)] p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Content block {sectionIndex + 1}</p>
              <button
                type="button"
                onClick={() =>
                  onChange(path, {
                    ...node,
                    sections: (node.sections ?? []).filter((_, index) => index !== sectionIndex),
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove block
              </button>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">Heading</label>
                <input
                  value={section.heading}
                  onChange={(event) =>
                    onChange(path, {
                      ...node,
                      sections: (node.sections ?? []).map((item, index) =>
                        index === sectionIndex ? { ...item, heading: event.target.value } : item,
                      ),
                    })
                  }
                  placeholder="Introduction"
                  className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Example title</label>
                <input
                  value={section.exampleTitle}
                  onChange={(event) =>
                    onChange(path, {
                      ...node,
                      sections: (node.sections ?? []).map((item, index) =>
                        index === sectionIndex ? { ...item, exampleTitle: event.target.value } : item,
                      ),
                    })
                  }
                  placeholder="Basic example"
                  className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold">Body content</label>
                <textarea
                  value={section.body}
                  onChange={(event) =>
                    onChange(path, {
                      ...node,
                      sections: (node.sections ?? []).map((item, index) =>
                        index === sectionIndex ? { ...item, body: event.target.value } : item,
                      ),
                    })
                  }
                  rows={4}
                  placeholder="Explain the concept here."
                  className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Code language</label>
                <select
                  value={section.language}
                  onChange={(event) =>
                    onChange(path, {
                      ...node,
                      sections: (node.sections ?? []).map((item, index) =>
                        index === sectionIndex ? { ...item, language: event.target.value as TutorialSection["language"] } : item,
                      ),
                    })
                  }
                  className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                >
                  <option value="html">HTML</option>
                  <option value="css">CSS</option>
                  <option value="javascript">JavaScript</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold">Code example</label>
                <textarea
                  value={section.code}
                  onChange={(event) =>
                    onChange(path, {
                      ...node,
                      sections: (node.sections ?? []).map((item, index) =>
                        index === sectionIndex ? { ...item, code: event.target.value } : item,
                      ),
                    })
                  }
                  rows={5}
                  placeholder="<h1>Hello world</h1>"
                  className="w-full rounded-2xl border border-[var(--border)] bg-slate-950 px-4 py-3 font-mono text-sm text-slate-100 outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3 border-l border-[var(--border)] pl-4">
        {(node.children ?? []).map((child, childIndex) => (
          <TopicBranch
            key={`${child.slug || "child"}-${childIndex}`}
            node={child}
            path={[...path, childIndex]}
            onChange={onChange}
            onRemove={onRemove}
          />
        ))}

        <button
          type="button"
          onClick={() =>
            onChange(path, {
              ...node,
              children: [...(node.children ?? []), { ...createTopicNode(), kind: addChildKind }],
            })
          }
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold"
        >
          <Plus className="h-3.5 w-3.5" />
          Add {addChildKind === "sub-subtopic" ? "sub-subtopic" : "subtopic"}
        </button>
      </div>
    </div>
  );
}

export function TopicTreeEditor({ value, onChange }: TopicTreeEditorProps) {
  const topics = Array.isArray(value) ? value : [];

  function handleChange(path: number[], nextNode: TopicNode) {
    onChange(updateNode(topics, path, () => nextNode));
  }

  function handleRemove(path: number[]) {
    onChange(removeNode(topics, path));
  }

  return (
    <div className="space-y-4 rounded-[26px] border border-[var(--border)] bg-white p-4 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold">Table of Contents</h3>
          <p className="mt-1 text-sm text-slate-500">Create topics and nested subtopics like a book outline.</p>
        </div>
        <button
          type="button"
          onClick={() => onChange([...topics, { ...createTopicNode(), kind: "topic" }])}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add topic
        </button>
      </div>

      <div className="space-y-4">
        {topics.map((topic, index) => (
          <TopicBranch
            key={`${topic.slug || "topic"}-${index}`}
            node={topic}
            path={[index]}
            onChange={handleChange}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}
