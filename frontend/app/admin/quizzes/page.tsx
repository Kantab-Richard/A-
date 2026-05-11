import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminQuizzes, getAdminTutorials } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

const AdminQuizzesManager = dynamic(
  () => import("@/components/admin/AdminQuizzesManager").then((module) => module.AdminQuizzesManager),
  { loading: () => <div className="h-[420px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminQuizzesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || !["admin", "editor"].includes(session.user.role)) {
    redirect("/login");
  }

  const [navbarData, quizzes, tutorials] = await Promise.all([
    getNavbarData(),
    getAdminQuizzes(session.accessToken),
    getAdminTutorials(session.accessToken),
  ]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell title="Quiz manager" description="Build MCQs for lessons and exam practice, then control their draft or published state from one queue.">
          <AdminQuizzesManager quizzes={quizzes} tutorials={tutorials} />
        </AdminShell>
      </main>
    </div>
  );
}
