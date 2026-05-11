"use client";

import { useState } from "react";

import { Tutorial } from "@/types";

export function TutorialManager({ tutorials }: { tutorials: Tutorial[] }) {
  const [status, setStatus] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "HTML",
    description: "",
    level: "Beginner",
    duration: "3 hours",
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Saving tutorial...");
    await fetch("/api/admin/tutorials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        content: [
          {
            heading: "Intro section",
            body: "Add richer sections from the editor after creating the tutorial.",
            exampleTitle: "Starter example",
            language: "html",
            code: "<h1>Starter lesson</h1>",
          },
        ],
        resourceIds: [],
        references: [],
      }),
    });
    setStatus("Tutorial saved.");
  }

  async function removeTutorial(slug: string) {
    setStatus("Deleting tutorial...");
    await fetch(`/api/admin/tutorials?slug=${slug}`, { method: "DELETE" });
    setStatus("Tutorial deleted.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="surface rounded-[28px] p-6">
        <h2 className="text-2xl font-bold">Tutorial Library</h2>
        <div className="mt-5 space-y-3">
          {tutorials.map((tutorial) => (
            <div key={tutorial._id} className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[var(--surface-muted)] p-4">
              <div>
                <p className="font-semibold">{tutorial.title}</p>
                <p className="text-sm text-slate-500">{tutorial.category}</p>
              </div>
              <button
                type="button"
                onClick={() => removeTutorial(tutorial.slug)}
                className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="surface rounded-[28px] p-6">
        <h2 className="text-2xl font-bold">Create Tutorial</h2>
        <div className="mt-5 grid gap-4">
          <input
            required
            placeholder="Title"
            value={form.title}
            onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 outline-none"
          />
          <input
            required
            placeholder="Slug"
            value={form.slug}
            onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 outline-none"
          />
          <input
            required
            placeholder="Category"
            value={form.category}
            onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 outline-none"
          />
          <textarea
            required
            placeholder="Description"
            value={form.description}
            onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
            className="min-h-28 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 outline-none"
          />
        </div>
        {status && <p className="mt-4 text-sm text-slate-500">{status}</p>}
        <button type="submit" className="mt-6 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
          Save Tutorial
        </button>
      </form>
    </div>
  );
}
