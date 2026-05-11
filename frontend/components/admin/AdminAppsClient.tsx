"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";

import { DataTable } from "@/components/admin/DataTable";
import { getBackendApiUrl } from "@/lib/backend-api";
import { AppModule } from "@/types";

function normalizeId<T extends { _id?: unknown; id?: unknown }>(document: T) {
  return {
    ...document,
    _id: String(document._id ?? document.id),
  };
}

export function AdminAppsClient({ initialApps }: { initialApps: AppModule[] }) {
  const { data: session } = useSession();
  const [apps, setApps] = useState(initialApps);
  const [message, setMessage] = useState<string | null>(null);

  async function updateVisibility(id: string, payload: { visibility: "active" | "hidden" | "disabled"; description?: string }) {
    if (!session?.accessToken) return;

    const response = await fetch(getBackendApiUrl(`/admin/apps/${id}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setMessage("Could not update the app module.");
      return;
    }

    const result = await response.json();
    setApps((current) => current.map((item) => (item._id === id ? (normalizeId(result.data) as AppModule) : item)));
    setMessage("App module updated.");
  }

  return (
    <div className="space-y-6">
      <div className="surface rounded-[28px] p-6">
        <h2 className="text-xl font-bold">App module control panel</h2>
        <p className="mt-3 text-sm text-slate-500">
          Enable, hide, or disable learning utilities across the platform without touching code deployment.
        </p>
      </div>
      {message ? <p className="text-sm text-[var(--brand)]">{message}</p> : null}
      <DataTable
        columns={["App", "Category", "Description", "Visibility"]}
        rows={apps.map((app) => [
          <div key={`${app._id}-name`}>
            <p className="font-semibold">{app.name}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{app.key}</p>
          </div>,
          app.category,
          app.description,
          <select
            key={`${app._id}-visibility`}
            defaultValue={app.visibility}
            className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 dark:bg-slate-950"
            onChange={(event) =>
              updateVisibility(app._id, {
                visibility: event.target.value as "active" | "hidden" | "disabled",
                description: app.description,
              })
            }
          >
            <option value="active">active</option>
            <option value="hidden">hidden</option>
            <option value="disabled">disabled</option>
          </select>,
        ])}
      />
    </div>
  );
}
