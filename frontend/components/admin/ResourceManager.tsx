"use client";

import Link from "next/link";
import { useState } from "react";

import { Resource } from "@/types";

export function ResourceManager({ resources }: { resources: Resource[] }) {
  const [status, setStatus] = useState<string | null>(null);

  async function removeResource(id: string) {
    setStatus("Deleting resource...");
    await fetch(`/api/admin/resources?id=${id}`, { method: "DELETE" });
    setStatus("Resource deleted.");
  }

  return (
    <div className="surface rounded-[28px] p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Resource Management</h2>
        {status && <p className="text-sm text-slate-500">{status}</p>}
      </div>
      <div className="space-y-3">
        {resources.map((resource) => (
          <div key={resource._id} className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[var(--surface-muted)] p-4">
            <div>
              <p className="font-semibold">{resource.title}</p>
              <p className="text-sm text-slate-500">{resource.category}</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href={`/resources/${resource._id}`} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold">
                View
              </Link>
              <button
                type="button"
                onClick={() => removeResource(resource._id)}
                className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
