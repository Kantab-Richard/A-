"use client";

import { useState } from "react";

import { AppUser } from "@/types";

export function RoleManager({ users }: { users: AppUser[] }) {
  const [status, setStatus] = useState<string | null>(null);

  async function updateRole(id: string, role: "admin" | "user") {
    setStatus("Saving role...");
    await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, role }),
    });
    setStatus("Role updated.");
  }

  return (
    <div className="surface rounded-[28px] p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">User Management</h2>
        {status && <p className="text-sm text-slate-500">{status}</p>}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              <th className="px-3 py-3">Name</th>
              <th className="px-3 py-3">Email</th>
              <th className="px-3 py-3">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b border-[var(--border)] last:border-0">
                <td className="px-3 py-4 font-semibold">{user.name}</td>
                <td className="px-3 py-4">{user.email}</td>
                <td className="px-3 py-4">
                  <select
                    defaultValue={user.role}
                    onChange={(event) => updateRole(user._id, event.target.value as "admin" | "user")}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
