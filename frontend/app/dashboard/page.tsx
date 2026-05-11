import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { Navbar } from "@/components/Navbar";
import { UserDashboard } from "@/components/UserDashboard";
import { authOptions } from "@/lib/auth";
import { getNavbarData } from "@/lib/navbar-data";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  const navbarData = await getNavbarData();

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <UserDashboard />
    </div>
  );
}
