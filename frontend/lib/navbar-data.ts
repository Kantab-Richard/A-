import { getCourses, getTutorialSearchItems } from "@/lib/data";

export async function getNavbarData() {
  const [courses, tutorials] = await Promise.all([getCourses(), getTutorialSearchItems()]);
  return { courses, tutorials };
}
