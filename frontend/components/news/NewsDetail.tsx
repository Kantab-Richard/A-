import Link from "next/link";

import { NewsArticle } from "@/types";
import { formatDate } from "@/lib/utils";
import { NewsCard } from "@/components/news/NewsCard";

export function NewsDetail({ article, related }: { article: NewsArticle; related: NewsArticle[] }) {
  return (
    <div className="space-y-8">
      <article className="surface overflow-hidden rounded-[32px]">
        <div className="h-[320px] bg-cover bg-center lg:h-[460px]" style={{ backgroundImage: `url('${article.image}')` }} />
        <div className="p-6 lg:p-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 font-semibold text-[var(--brand-dark)]">{article.category}</span>
            <span>{article.author}</span>
            <span>{formatDate(article.createdAt)}</span>
            <span>{article.views} views</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight lg:text-6xl">{article.title}</h1>
          <div className="mt-6 max-w-4xl whitespace-pre-line text-base leading-8 text-slate-700 dark:text-slate-300">{article.content}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            {article.tags.map((tag) => (
              <Link key={tag} href={`/news?tag=${encodeURIComponent(tag)}`} className="rounded-full bg-[var(--surface-muted)] px-3 py-2 text-xs font-semibold">
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </article>

      <section className="surface rounded-[32px] p-6">
        <h2 className="text-3xl font-black">Related News</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {related.map((item) => (
            <NewsCard key={item._id} article={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
