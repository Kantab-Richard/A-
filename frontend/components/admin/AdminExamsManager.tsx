"use client";

import { AdminCollectionClient } from "@/components/admin/AdminCollectionClient";
import { Exam } from "@/types";

export function AdminExamsManager({ exams }: { exams: Exam[] }) {
  return (
    <AdminCollectionClient<Exam>
      title="Exam structure manager"
      description="Create exam shells with subject, level, duration, year, and seed questions for the CBT simulator."
      endpoint="exams"
      initialItems={exams}
      fields={[
        { name: "title", label: "Title", type: "text", placeholder: "WAEC Mathematics 2025 Mock" },
        { name: "subject", label: "Subject", type: "text", placeholder: "Mathematics" },
        {
          name: "level",
          label: "Level",
          type: "select",
          options: ["BECE", "WAEC", "NOVDEC", "TERTIARY"].map((value) => ({ label: value, value })),
        },
        { name: "year", label: "Year", type: "number" },
        { name: "durationMinutes", label: "Duration (mins)", type: "number" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["draft", "published", "archived"].map((value) => ({ label: value, value })),
        },
        { name: "tags", label: "Tags", type: "text", placeholder: "mock, revision, cbt" },
        { name: "description", label: "Description", type: "textarea", placeholder: "Short overview of this exam set." },
      ]}
      columns={["Title", "Subject", "Level", "Year", "Status"]}
      toFormValues={(item) => ({
        title: item?.title ?? "",
        subject: item?.subject ?? "General",
        level: item?.level ?? "WAEC",
        year: item?.year ?? 2026,
        durationMinutes: item?.durationMinutes ?? 60,
        status: item?.status ?? "draft",
        tags: item?.tags?.join(", ") ?? "",
        description: item?.description ?? "",
      })}
      toPayload={(values) => ({
        ...values,
        category: "exam",
        tags: String(values.tags)
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        questions: [],
      })}
      renderRow={(item) => [item.title, item.subject, item.level, item.year, item.status]}
    />
  );
}
