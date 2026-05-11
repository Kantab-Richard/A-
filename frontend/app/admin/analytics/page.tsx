import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatsCards } from "@/components/admin/StatsCards";
import { getAdminAnalytics } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

const AdminAnalyticsClient = dynamic(
  () => import("@/components/admin/AdminAnalyticsClient").then((module) => module.AdminAnalyticsClient),
  { loading: () => <div className="h-[420px] animate-pulse rounded-[28px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminAnalyticsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || session.user.role !== "admin") {
    redirect("/login");
  }

  const [navbarData, analytics] = await Promise.all([getNavbarData(), getAdminAnalytics(session.accessToken)]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell title="Platform analytics" description="Monitor adoption, content performance, and exam trends across the entire A+ platform.">
          <div className="space-y-6">
            <StatsCards
              items={[
                { label: "Total users", value: analytics.totalUsers },
                { label: "Active today", value: analytics.activeUsersToday },
                { label: "Most viewed", value: analytics.mostViewedContent },
              ]}
            />
            <AdminAnalyticsClient analytics={analytics} />
          </div>
        </AdminShell>
      </main>
    </div>
  );
}
