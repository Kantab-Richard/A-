import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminTutorials } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

const AdminTutorialsManager = dynamic(
  () => import("@/components/admin/AdminTutorialsManager").then((module) => module.AdminTutorialsManager),
  { loading: () => <div className="h-[420px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminTutorialsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || !["admin", "editor"].includes(session.user.role)) {
    redirect("/login");
  }

  const [navbarData, tutorials] = await Promise.all([getNavbarData(), getAdminTutorials(session.accessToken)]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell title="Tutorial manager" description="Create coding and academic tutorials, assign level and subject, and control publishing from one workspace.">
          <AdminTutorialsManager tutorials={tutorials} />
        </AdminShell>
      </main>
    </div>
  );
}
