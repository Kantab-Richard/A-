import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminExams } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

const AdminExamsManager = dynamic(
  () => import("@/components/admin/AdminExamsManager").then((module) => module.AdminExamsManager),
  { loading: () => <div className="h-[420px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminExamsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || !["admin", "editor"].includes(session.user.role)) {
    redirect("/login");
  }

  const [navbarData, exams] = await Promise.all([getNavbarData(), getAdminExams(session.accessToken)]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell title="Exam manager" description="Organize CBT-ready exam banks for BECE, WAEC, NOVDEC, and tertiary learners with timing and yearly grouping.">
          <AdminExamsManager exams={exams} />
        </AdminShell>
      </main>
    </div>
  );
}
