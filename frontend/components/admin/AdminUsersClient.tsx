"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { ShieldCheck, UserCog } from "lucide-react";

import { DataTable } from "@/components/admin/DataTable";
import { getBackendApiUrl } from "@/lib/backend-api";
import { AppUser, UserRole } from "@/types";

function normalizeId<T extends { _id?: unknown; id?: unknown }>(document: T) {
  return {
    ...document,
    _id: String(document._id ?? document.id),
  };
}

export function AdminUsersClient({ initialUsers }: { initialUsers: AppUser[] }) {
  const { data: session } = useSession();
  const [users, setUsers] = useState(initialUsers);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function updateUser(id: string, payload: { role?: UserRole; status?: "active" | "suspended" }) {
    if (!session?.accessToken) return;
    setSavingId(id);
    setMessage(null);

    const response = await fetch(getBackendApiUrl(`/admin/users/${id}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setSavingId(null);
      setMessage("Could not update this user right now.");
      return;
    }

    const result = await response.json();
    setUsers((current) => current.map((item) => (item._id === id ? (normalizeId(result.data) as AppUser) : item)));
    setSavingId(null);
    setMessage("User account updated.");
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="surface rounded-[28px] p-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[var(--brand)]" />
            <h2 className="text-xl font-bold">Role access control</h2>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            Promote administrators, assign editors, and keep learner accounts active or suspended without leaving the dashboard.
          </p>
        </div>
        <div className="surface rounded-[28px] p-6">
          <div className="flex items-center gap-3">
            <UserCog className="h-5 w-5 text-[var(--brand)]" />
            <h2 className="text-xl font-bold">User base snapshot</h2>
          </div>
          <p className="mt-3 text-4xl font-black text-[var(--brand)]">{users.length}</p>
          <p className="mt-2 text-sm text-slate-500">{users.filter((item) => item.status !== "suspended").length} currently active</p>
        </div>
      </div>
      {message ? <p className="text-sm text-[var(--brand)]">{message}</p> : null}
      <DataTable
        columns={["Name", "Email", "Role", "Status", "Actions"]}
        rows={users.map((user) => [
          <div key={`${user._id}-identity`}>
            <p className="font-semibold">{user.name}</p>
          </div>,
          user.email,
          <select
            key={`${user._id}-role`}
            defaultValue={user.role}
            className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 dark:bg-slate-950"
            onChange={(event) => updateUser(user._id, { role: event.target.value as UserRole })}
          >
            <option value="admin">admin</option>
            <option value="editor">editor</option>
            <option value="student">student</option>
            <option value="user">user</option>
          </select>,
          <select
            key={`${user._id}-status`}
            defaultValue={user.status ?? "active"}
            className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 dark:bg-slate-950"
            onChange={(event) => updateUser(user._id, { status: event.target.value as "active" | "suspended" })}
          >
            <option value="active">active</option>
            <option value="suspended">suspended</option>
          </select>,
          <button
            key={`${user._id}-action`}
            type="button"
            disabled={savingId === user._id}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold"
            onClick={() => updateUser(user._id, { status: user.status === "suspended" ? "active" : "suspended" })}
          >
            {savingId === user._id ? "Saving..." : user.status === "suspended" ? "Restore" : "Suspend"}
          </button>,
        ])}
      />
    </div>
  );
}
