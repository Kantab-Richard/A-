import Link from "next/link";

import { NewsArticle } from "@/types";
import { formatDate } from "@/lib/utils";

const badgeStyles: Record<NewsArticle["category"], string> = {
  WAEC: "bg-emerald-100 text-emerald-800",
  BECE: "bg-sky-100 text-sky-800",
  NOVDEC: "bg-amber-100 text-amber-800",
  TERTIARY: "bg-violet-100 text-violet-800",
  TECH: "bg-slate-200 text-slate-800",
  CAMPUS: "bg-rose-100 text-rose-800",
};

export function NewsCard({ article, featured = false }: { article: NewsArticle; featured?: boolean }) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className={`surface overflow-hidden rounded-[28px] transition hover:-translate-y-1 ${
        featured ? "grid gap-0 lg:grid-cols-[1.1fr_0.9fr]" : "block"
      }`}
    >
      <div
        className={`bg-cover bg-center ${featured ? "min-h-[320px]" : "h-56"}`}
        style={{ backgroundImage: `url('${article.image}')` }}
      />
      <div className="p-6">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${badgeStyles[article.category]}`}>{article.category}</span>
        <h3 className="mt-4 text-2xl font-black leading-tight">{article.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{article.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span>{article.author}</span>
          <span>{formatDate(article.createdAt)}</span>
          <span>{article.views} views</span>
        </div>
      </div>
    </Link>
  );
}
