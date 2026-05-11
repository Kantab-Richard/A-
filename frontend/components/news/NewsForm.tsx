"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { uploadNewsImage, validateImageFile } from "@/lib/storage";
import { slugify } from "@/lib/utils";
import { NewsArticle } from "@/types";

const categories = ["WAEC", "BECE", "NOVDEC", "TERTIARY", "TECH", "CAMPUS"] as const;

export function NewsForm({ article }: { article?: NewsArticle | null }) {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [title, setTitle] = useState(article?.title ?? "");
  const generatedSlug = useMemo(() => slugify(title || article?.slug || ""), [article?.slug, title]);
  const [slug, setSlug] = useState(article?.slug ?? "");
  const [content, setContent] = useState(article?.content ?? "");
  const [excerpt, setExcerpt] = useState(article?.excerpt ?? "");
  const [image, setImage] = useState(article?.image ?? "");
  const [author, setAuthor] = useState(article?.author ?? "A+ News Desk");
  const [category, setCategory] = useState<NewsArticle["category"]>(article?.category ?? "WAEC");
  const [tags, setTags] = useState(article?.tags.join(", ") ?? "");
  const [published, setPublished] = useState(article?.published ?? true);

  async function handleImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      validateImageFile(file);
      setStatus("Uploading image...");
      const url = await uploadNewsImage(file, `news/${Date.now()}-${file.name}`, setUploadProgress);
      setImage(url);
      setStatus("Image uploaded.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Image upload failed.");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Saving article...");
    const payload = {
      _id: article?._id,
      title,
      slug: slug || generatedSlug,
      content,
      excerpt: excerpt || content.slice(0, 160),
      image,
      author,
      category,
      tags: tags.split(",").map((item) => item.trim()).filter(Boolean),
      published,
    };

    const response = await fetch(article ? `/api/news/${article._id}` : "/api/news", {
      method: article ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setStatus("Unable to save article.");
      return;
    }

    setStatus("Article saved.");
    router.push("/admin/news");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="surface rounded-[28px] p-6">
      <div className="grid gap-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="rounded-2xl border border-[var(--border)] px-4 py-3" required />
        <input value={slug || generatedSlug} onChange={(e) => setSlug(e.target.value)} placeholder="Slug" className="rounded-2xl border border-[var(--border)] px-4 py-3" required />
        <select value={category} onChange={(e) => setCategory(e.target.value as NewsArticle["category"])} className="rounded-2xl border border-[var(--border)] px-4 py-3">
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" className="rounded-2xl border border-[var(--border)] px-4 py-3" required />
        <input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Short description / excerpt" className="rounded-2xl border border-[var(--border)] px-4 py-3" />
        <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags separated by commas" className="rounded-2xl border border-[var(--border)] px-4 py-3" />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Article content" className="min-h-72 rounded-2xl border border-[var(--border)] px-4 py-3" required />
        <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Image URL" className="rounded-2xl border border-[var(--border)] px-4 py-3" required />
        <input type="file" accept="image/*" onChange={handleImage} className="rounded-2xl border border-[var(--border)] px-4 py-3" />
        <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
          <div className="h-full bg-[var(--brand)] transition-all" style={{ width: `${uploadProgress}%` }} />
        </div>
        <label className="flex items-center gap-3 rounded-2xl bg-[var(--surface-muted)] px-4 py-3 text-sm font-semibold">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
          Publish article
        </label>
      </div>
      {status ? <p className="mt-4 text-sm text-slate-500">{status}</p> : null}
      <button type="submit" className="mt-5 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
        {article ? "Update News" : "Create News"}
      </button>
    </form>
  );
}
