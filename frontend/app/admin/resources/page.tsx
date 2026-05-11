import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminResources } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

const AdminResourcesManager = dynamic(
  () => import("@/components/admin/AdminResourcesManager").then((module) => module.AdminResourcesManager),
  { loading: () => <div className="h-[420px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminResourcesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || !["admin", "editor"].includes(session.user.role)) {
    redirect("/login");
  }

  const [navbarData, resources] = await Promise.all([getNavbarData(), getAdminResources(session.accessToken)]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell
          title="Resource manager"
          description="Upload, classify, and archive PDFs and slide decks across BECE, WAEC, NOVDEC, and tertiary collections."
        >
          <AdminResourcesManager resources={resources} />
        </AdminShell>
      </main>
    </div>
  );
}
