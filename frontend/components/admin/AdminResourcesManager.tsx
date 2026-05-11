"use client";

import { AdminCollectionClient } from "@/components/admin/AdminCollectionClient";
import { Resource } from "@/types";

const typeOptions = [
  { label: "PDF", value: "pdf" },
  { label: "Slides", value: "slide" },
];
const levelOptions = ["BECE", "WAEC", "NOVDEC", "TERTIARY"].map((value) => ({ label: value, value }));
const statusOptions = ["draft", "published", "archived"].map((value) => ({ label: value, value }));

export function AdminResourcesManager({ resources }: { resources: Resource[] }) {
  return (
    <AdminCollectionClient<Resource>
      title="Resource operations"
      description="Create or update resources with subject, level, storage URL, and publication status."
      endpoint="resources"
      initialItems={resources}
      fields={[
        { name: "title", label: "Title", type: "text", placeholder: "WAEC Mathematics Practice Pack" },
        { name: "description", label: "Description", type: "textarea", placeholder: "Short summary of this file and who it helps." },
        { name: "type", label: "File type", type: "select", options: typeOptions },
        { name: "fileUrl", label: "File URL", type: "text", placeholder: "https://..." },
        { name: "category", label: "Category", type: "text", placeholder: "Past Questions" },
        { name: "subject", label: "Subject", type: "text", placeholder: "Mathematics" },
        { name: "level", label: "Level", type: "select", options: levelOptions },
        { name: "year", label: "Year", type: "number" },
        { name: "status", label: "Status", type: "select", options: statusOptions },
        { name: "createdBy", label: "Created by", type: "text", placeholder: "Admin Desk" },
      ]}
      columns={["Title", "Type", "Level", "Status"]}
      toFormValues={(item) => ({
        title: item?.title ?? "",
        description: item?.description ?? "",
        type: item?.type ?? "pdf",
        fileUrl: item?.fileUrl ?? "",
        category: item?.category ?? "",
        subject: item?.subject ?? "General",
        level: item?.level ?? "WAEC",
        year: item?.year ?? 2026,
        status: item?.status ?? "draft",
        createdBy: item?.createdBy ?? "Admin Desk",
      })}
      toPayload={(values) => values}
      renderRow={(item) => [item.title, item.type, item.level ?? "General", item.status ?? "draft"]}
    />
  );
}
