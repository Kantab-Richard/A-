import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminNews } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

const AdminNewsManager = dynamic(
  () => import("@/components/admin/AdminNewsManager").then((module) => module.AdminNewsManager),
  { loading: () => <div className="h-[420px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminNewsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || !["admin", "editor"].includes(session.user.role)) {
    redirect("/login");
  }

  const [navbarData, news] = await Promise.all([getNavbarData(), getAdminNews(session.accessToken)]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell title="News manager" description="Publish exam, technology, tertiary, and campus updates with SEO-friendly slugs and controlled visibility.">
          <AdminNewsManager news={news} />
        </AdminShell>
      </main>
    </div>
  );
}
