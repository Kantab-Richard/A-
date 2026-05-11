import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminUsersClient } from "@/components/admin/AdminUsersClient";
import { getAdminUsers } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken || session.user.role !== "admin") {
    redirect("/login");
  }

  const [navbarData, users] = await Promise.all([getNavbarData(), getAdminUsers(session.accessToken)]);

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <AdminShell
          title="User management"
          description="Review every learner account, promote staff roles, and suspend or restore access directly from the admin workspace."
        >
          <AdminUsersClient initialUsers={users} />
        </AdminShell>
      </main>
    </div>
  );
}
