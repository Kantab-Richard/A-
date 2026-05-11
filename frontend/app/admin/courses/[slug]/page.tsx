import dynamic from "next/dynamic";
import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";

import { getAdminCourses, getAdminTutorials } from "@/lib/admin-data";
import { authOptions } from "@/lib/auth";
import { findTutorialForCourse, mergeTutorialSources } from "@/lib/course-authoring";
import { getTutorials } from "@/lib/data";

const CourseAuthoringWorkspace = dynamic(
  () => import("@/components/admin/CourseAuthoringWorkspace").then((module) => module.CourseAuthoringWorkspace),
  { loading: () => <div className="min-h-[80vh] animate-pulse rounded-[36px] bg-slate-100 dark:bg-slate-800" /> },
);

export default async function AdminCourseWorkspacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || !["admin", "editor"].includes(session.user.role)) {
    redirect("/login");
  }

  const { slug } = await params;
  const tutorialsForNavbar = await getTutorials();
  const courses = await getAdminCourses(session.accessToken);
  const adminTutorials = await getAdminTutorials(session.accessToken);
  const tutorials = mergeTutorialSources(tutorialsForNavbar, adminTutorials);
  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    notFound();
  }

  const tutorial = findTutorialForCourse(course, tutorials);
  const isPersisted = adminTutorials.some((item) => item.slug === (tutorial?.slug ?? ""));

  return <CourseAuthoringWorkspace course={course} tutorial={tutorial} isPersisted={isPersisted} />;
}
