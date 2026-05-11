import { NewsArticle } from "@/types";

import { NewsCard } from "@/components/news/NewsCard";

export function NewsList({ articles }: { articles: NewsArticle[] }) {
  if (!articles.length) {
    return <div className="surface rounded-[28px] p-8 text-center text-slate-500">No news articles matched your filters.</div>;
  }

  const [featured, ...rest] = articles;

  return (
    <div className="space-y-6">
      {featured ? <NewsCard article={featured} featured /> : null}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {rest.map((article) => (
          <NewsCard key={article._id} article={article} />
        ))}
      </div>
    </div>
  );
}
