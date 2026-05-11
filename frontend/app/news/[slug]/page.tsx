import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { NewsDetail } from "@/components/news/NewsDetail";
import { getNewsBySlug, getRelatedNews, incrementNewsViewsBySlug } from "@/lib/data";
import { getNavbarData } from "@/lib/navbar-data";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug, true);
  if (!article) return { title: "News" };

  return {
    title: `${article.title} | A+ News`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default async function SingleNewsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [navbarData, article] = await Promise.all([getNavbarData(), incrementNewsViewsBySlug(slug)]);

  if (!article) notFound();

  const related = await getRelatedNews(article);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <NewsDetail article={article} related={related} />
      </main>
      <Footer />
    </div>
  );
}
