import dynamic from "next/dynamic";

import { Navbar } from "@/components/Navbar";
import { getNavbarData } from "@/lib/navbar-data";

const CodeEditor = dynamic(() => import("@/components/CodeEditor").then((module) => module.CodeEditor), {
  loading: () => <div className="surface h-[640px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" />,
});

export default async function EditorPage({
  searchParams,
}: {
  searchParams?: Promise<{ language?: "html" | "css" | "javascript" }>;
}) {
  const navbarData = await getNavbarData();
  const params = await searchParams;

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <div className="mb-6 max-w-3xl">
          <p className="text-sm font-semibold text-[var(--brand)]">Try it Yourself</p>
          <h1 className="mt-2 text-4xl font-black">Write code on the left and preview it on the right.</h1>
          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            This workspace mirrors the W3Schools coding flow, with Monaco-powered editing and sandboxed rendering.
          </p>
        </div>
        <CodeEditor initialLanguage={params?.language ?? "html"} />
      </main>
    </div>
  );
}
