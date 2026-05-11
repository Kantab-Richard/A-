import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { getAdminCourses, getAdminTutorials } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { mergeTutorialSources } from "@/lib/course-authoring";
import { getTutorials } from "@/lib/data";

const CourseLibraryClient = dynamic(
  () => import("@/components/admin/CourseLibraryClient").then((module) => module.CourseLibraryClient),
  { loading: () => <div className="min-h-[70vh] animate-pulse rounded-[36px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminCoursesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || !["admin", "editor"].includes(session.user.role)) {
    redirect("/login");
  }

  const tutorialsForNavbar = await getTutorials();
  const courses = await getAdminCourses(session.accessToken);
  const adminTutorials = await getAdminTutorials(session.accessToken);
  const tutorials = mergeTutorialSources(tutorialsForNavbar, adminTutorials);

  return <CourseLibraryClient courses={courses} tutorials={tutorials} />;
}
