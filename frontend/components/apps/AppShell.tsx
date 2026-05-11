import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getTutorials } from "@/lib/data";

export async function AppShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const tutorials = await getTutorials();

  return (
    <div className="app-shell">
      <Navbar tutorials={tutorials} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <Link
          href="/apps"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Apps
        </Link>
        <section className="overflow-hidden rounded-[32px] border border-[var(--border)] bg-[linear-gradient(135deg,#0b1c17_0%,#0f2f25_45%,#0a241d_100%)] px-6 py-10 text-white lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-200">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-emerald-50/85 lg:text-lg">{description}</p>
        </section>
        <div className="mt-8">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
