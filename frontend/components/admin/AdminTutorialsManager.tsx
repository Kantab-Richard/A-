"use client";

import { AdminCollectionClient } from "@/components/admin/AdminCollectionClient";
import { Tutorial } from "@/types";

export function AdminTutorialsManager({ tutorials }: { tutorials: Tutorial[] }) {
  return (
    <AdminCollectionClient<Tutorial>
      title="Tutorial publishing flow"
      description="Build new lesson shells, update descriptions, and move tutorials from draft to published when they are ready."
      endpoint="tutorials"
      initialItems={tutorials}
      fields={[
        { name: "title", label: "Title", type: "text", placeholder: "Introduction to Algebra" },
        { name: "category", label: "Category", type: "text", placeholder: "Mathematics" },
        { name: "subject", label: "Subject", type: "text", placeholder: "Mathematics" },
        { name: "level", label: "Level", type: "text", placeholder: "WAEC" },
        { name: "duration", label: "Duration", type: "text", placeholder: "45 mins" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["draft", "published", "archived"].map((value) => ({ label: value, value })),
        },
        { name: "description", label: "Description", type: "richtext", placeholder: "Describe the learning outcome and structure of this tutorial." },
        { name: "topics", label: "Topics and subtopics", type: "topicTree" },
      ]}
      columns={["Title", "Category", "Level", "Status"]}
      toFormValues={(item) => ({
        title: item?.title ?? "",
        category: item?.category ?? "",
        subject: item?.subject ?? "General",
        level: item?.level ?? "",
        duration: item?.duration ?? "30 mins",
        status: item?.status ?? "draft",
        description: item?.description ?? "",
        topics: item?.topics ?? [],
      })}
      toPayload={(values) => ({
        ...values,
        content: [],
        topics: Array.isArray(values.topics) ? values.topics : [],
        resourceIds: [],
        references: [],
        tags: [],
      })}
      renderRow={(item) => [item.title, item.category, item.level, item.status ?? "draft"]}
    />
  );
}
