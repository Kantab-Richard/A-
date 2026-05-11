import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { NewsFilter } from "@/components/news/NewsFilter";
import { NewsList } from "@/components/news/NewsList";
import { NewsSearch } from "@/components/news/NewsSearch";
import { getNewsArticles, getTrendingNews } from "@/lib/data";
import { getNavbarData } from "@/lib/navbar-data";

export default async function NewsPage({
  searchParams,
}: {
  searchParams?: Promise<{ search?: string; category?: string; tag?: string; page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params?.page ?? "1");
  const [navbarData, result, trending] = await Promise.all([
    getNavbarData(),
    getNewsArticles({
      search: params?.search,
      category: params?.category,
      tag: params?.tag,
      page,
      pageSize: 7,
      publishedOnly: true,
    }),
    getTrendingNews(4),
  ]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <section className="overflow-hidden rounded-[32px] border border-[var(--border)] bg-[linear-gradient(135deg,#1b2430_0%,#243746_45%,#111827_100%)] px-6 py-10 text-white lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-200">News App</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black lg:text-6xl">Education and technology news for learners, campuses, and exam candidates.</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-100/85">Read updates across WAEC, BECE, NOVDEC, tertiary education, technology, and campus life from one searchable news hub.</p>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <div className="surface rounded-[28px] p-6">
              <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                <NewsSearch />
                <NewsFilter />
              </div>
            </div>
            <NewsList articles={result.items} />
            <div className="flex items-center justify-between rounded-[24px] bg-[var(--surface-muted)] px-5 py-4 text-sm font-semibold">
              <span>Page {result.page} of {result.totalPages}</span>
              <div className="flex gap-3">
                {result.page > 1 ? <Link href={`/news?page=${result.page - 1}`} className="rounded-full border border-[var(--border)] px-4 py-2">Previous</Link> : <span className="rounded-full border border-[var(--border)] px-4 py-2 opacity-50">Previous</span>}
                {result.page < result.totalPages ? <Link href={`/news?page=${result.page + 1}`} className="rounded-full bg-[var(--brand)] px-4 py-2 text-white">Next</Link> : <span className="rounded-full bg-[var(--brand)] px-4 py-2 text-white opacity-50">Next</span>}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="surface rounded-[28px] p-6">
              <p className="text-sm font-semibold text-[var(--brand)]">Trending News</p>
              <div className="mt-5 space-y-4">
                {trending.map((item, index) => (
                  <Link key={item._id} href={`/news/${item.slug}`} className="block rounded-[22px] bg-[var(--surface-muted)] p-4">
                    <p className="text-xs font-semibold text-slate-500">#{index + 1} • {item.views} views</p>
                    <h2 className="mt-2 text-lg font-bold leading-7">{item.title}</h2>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
