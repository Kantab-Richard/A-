"use client";

import { AdminCollectionClient } from "@/components/admin/AdminCollectionClient";
import { Quiz, Tutorial } from "@/types";

export function AdminQuizzesManager({
  quizzes,
  tutorials,
}: {
  quizzes: Quiz[];
  tutorials: Tutorial[];
}) {
  return (
    <AdminCollectionClient<Quiz>
      title="Assessment item creator"
      description="Create tutorial-linked MCQs with answer keys and short explanations."
      endpoint="quizzes"
      initialItems={quizzes}
      fields={[
        {
          name: "tutorialId",
          label: "Tutorial",
          type: "select",
          options: tutorials.map((tutorial) => ({ label: tutorial.title, value: tutorial._id })),
        },
        { name: "subject", label: "Subject", type: "text", placeholder: "Mathematics" },
        {
          name: "level",
          label: "Level",
          type: "select",
          options: ["BECE", "WAEC", "NOVDEC", "TERTIARY"].map((value) => ({ label: value, value })),
        },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["draft", "published", "archived"].map((value) => ({ label: value, value })),
        },
        { name: "question", label: "Question", type: "textarea", placeholder: "Enter the MCQ prompt here..." },
        { name: "options", label: "Options", type: "text", placeholder: "Option A | Option B | Option C | Option D" },
        { name: "answer", label: "Correct answer", type: "text", placeholder: "Option B" },
        { name: "explanation", label: "Explanation", type: "textarea", placeholder: "Why this answer is correct..." },
      ]}
      columns={["Question", "Tutorial", "Level", "Status"]}
      toFormValues={(item) => ({
        tutorialId: item?.tutorialId ?? tutorials[0]?._id ?? "",
        subject: item?.subject ?? "General",
        level: item?.level ?? "WAEC",
        status: item?.status ?? "draft",
        question: item?.question ?? "",
        options: item?.options?.join(" | ") ?? "",
        answer: item?.answer ?? "",
        explanation: item?.explanation ?? "",
      })}
      toPayload={(values) => ({
        ...values,
        options: String(values.options)
          .split("|")
          .map((entry) => entry.trim())
          .filter(Boolean),
      })}
      renderRow={(item) => [
        <span key={`${item._id}-q`} className="block max-w-md truncate">
          {item.question}
        </span>,
        tutorials.find((tutorial) => tutorial._id === item.tutorialId)?.title ?? item.tutorialId,
        item.level ?? "General",
        item.status ?? "draft",
      ]}
    />
  );
}
