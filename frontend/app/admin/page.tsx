import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  getAdminAnalytics,
  getAdminApps,
  getAdminExams,
  getAdminNews,
  getAdminResources,
  getAdminTutorials,
} from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

const AdminDashboardClient = dynamic(
  () => import("@/components/admin/AdminDashboardClient").then((module) => module.AdminDashboardClient),
  { loading: () => <div className="h-[520px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken || !["admin", "editor"].includes(session.user.role)) {
    redirect("/login");
  }

  const [navbarData, analytics, tutorials, resources, news, exams, apps] = await Promise.all([
    getNavbarData(),
    getAdminAnalytics(session.accessToken),
    getAdminTutorials(session.accessToken),
    getAdminResources(session.accessToken),
    getAdminNews(session.accessToken),
    getAdminExams(session.accessToken),
    getAdminApps(session.accessToken),
  ]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell
          title="Admin master control"
          description="Run the full A+ ecosystem from one secure workspace for users, content, exams, resources, apps, and platform performance."
        >
          <AdminDashboardClient
            analytics={analytics}
            tutorials={tutorials}
            resources={resources}
            news={news}
            exams={exams}
            apps={apps}
          />
        </AdminShell>
      </main>
    </div>
  );
}
