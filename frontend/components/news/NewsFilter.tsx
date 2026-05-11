"use client";

import { useRouter, useSearchParams } from "next/navigation";

const categories = ["ALL", "WAEC", "BECE", "NOVDEC", "TERTIARY", "TECH", "CAMPUS"];

export function NewsFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selected = searchParams.get("category") ?? "ALL";

  function setCategory(category: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "ALL") params.delete("category");
    else params.set("category", category);
    params.delete("page");
    router.push(`/news?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => setCategory(category)}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${selected === category ? "bg-[var(--brand)] text-white" : "bg-[var(--surface-muted)]"}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
