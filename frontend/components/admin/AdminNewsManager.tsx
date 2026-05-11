"use client";

import { AdminCollectionClient } from "@/components/admin/AdminCollectionClient";
import { NewsArticle } from "@/types";

const categoryOptions = ["WAEC", "BECE", "NOVDEC", "TERTIARY", "TECH", "CAMPUS"].map((value) => ({ label: value, value }));
const statusOptions = ["draft", "published", "archived"].map((value) => ({ label: value, value }));

export function AdminNewsManager({ news }: { news: NewsArticle[] }) {
  return (
    <AdminCollectionClient<NewsArticle>
      title="News publishing desk"
      description="Create and maintain stories for learners, teachers, and campus readers from one moderated queue."
      endpoint="news"
      initialItems={news}
      fields={[
        { name: "title", label: "Title", type: "text", placeholder: "WAEC timetable update..." },
        { name: "author", label: "Author", type: "text", placeholder: "A+ News Desk" },
        { name: "category", label: "Category", type: "select", options: categoryOptions },
        { name: "image", label: "Image URL", type: "text", placeholder: "https://..." },
        { name: "status", label: "Status", type: "select", options: statusOptions },
        { name: "tags", label: "Tags", type: "text", placeholder: "waec, exams, update" },
        { name: "content", label: "Content", type: "richtext", placeholder: "Write the full article body here..." },
      ]}
      columns={["Title", "Category", "Author", "Status", "Views"]}
      toFormValues={(item) => ({
        title: item?.title ?? "",
        author: item?.author ?? "A+ News Desk",
        category: item?.category ?? "WAEC",
        image: item?.image ?? "",
        status: item?.status ?? (item?.published ? "published" : "draft"),
        tags: item?.tags?.join(", ") ?? "",
        content: item?.content ?? "",
      })}
      toPayload={(values) => ({
        ...values,
        tags: String(values.tags)
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        published: values.status === "published",
      })}
      renderRow={(item) => [item.title, item.category, item.author, item.status ?? "draft", item.views]}
    />
  );
}
