"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { NewsArticle } from "@/types";

export function NewsManager({ items }: { items: NewsArticle[] }) {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);

  async function remove(id: string) {
    setStatus("Deleting article...");
    await fetch(`/api/news/${id}`, { method: "DELETE" });
    setStatus("Article deleted.");
    router.refresh();
  }

  async function togglePublish(article: NewsArticle) {
    setStatus(article.published ? "Unpublishing article..." : "Publishing article...");
    await fetch(`/api/news/${article._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...article, published: !article.published }),
    });
    setStatus("Article updated.");
    router.refresh();
  }

  return (
    <div className="surface rounded-[28px] p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-bold">All News</h2>
        <div className="flex items-center gap-3">
          {status ? <p className="text-sm text-slate-500">{status}</p> : null}
          <Link href="/admin/news/create" className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">Create News</Link>
        </div>
      </div>
      <div className="space-y-3">
        {items.map((article) => (
          <div key={article._id} className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[var(--surface-muted)] p-4">
            <div>
              <p className="font-semibold">{article.title}</p>
              <p className="text-sm text-slate-500">{article.category} • {article.published ? "Published" : "Draft"} • {article.views} views</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/news/${article.slug}`} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold">View</Link>
              <Link href={`/admin/news/edit/${article._id}`} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold">Edit</Link>
              <button type="button" onClick={() => togglePublish(article)} className="rounded-full border border-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand)]">
                {article.published ? "Unpublish" : "Publish"}
              </button>
              <button type="button" onClick={() => remove(article._id)} className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
