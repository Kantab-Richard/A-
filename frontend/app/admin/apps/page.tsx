import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminApps } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

const AdminAppsClient = dynamic(
  () => import("@/components/admin/AdminAppsClient").then((module) => module.AdminAppsClient),
  { loading: () => <div className="h-[420px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminAppsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || session.user.role !== "admin") {
    redirect("/login");
  }

  const [navbarData, apps] = await Promise.all([getNavbarData(), getAdminApps(session.accessToken)]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell
          title="App module control"
          description="Turn major learning utilities on, hide them from navigation, or disable them during maintenance and rollout planning."
        >
          <AdminAppsClient initialApps={apps} />
        </AdminShell>
      </main>
    </div>
  );
}
