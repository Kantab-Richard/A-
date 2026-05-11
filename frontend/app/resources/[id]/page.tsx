import { notFound } from "next/navigation";

import { FileViewer } from "@/components/FileViewer";
import { Navbar } from "@/components/Navbar";
import { getResourceById } from "@/lib/data";
import { getNavbarData } from "@/lib/navbar-data";

export default async function ResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [navbarData, resource] = await Promise.all([getNavbarData(), getResourceById(id)]);

  if (!resource) {
    notFound();
  }

  return (
    <div className="app-shell">
      <Navbar tutorials={navbarData.tutorials} courses={navbarData.courses} />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <FileViewer resource={resource} />
      </main>
    </div>
  );
}
