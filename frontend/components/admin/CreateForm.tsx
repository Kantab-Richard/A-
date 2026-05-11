"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const adminContentSchema = z.object({
  title: z.string().min(3),
  subject: z.string().min(2),
  level: z.string().min(2),
  status: z.enum(["draft", "published", "archived"]),
  tags: z.string().optional(),
});

type AdminContentValues = z.infer<typeof adminContentSchema>;

export function CreateForm({
  title,
  defaultValues,
  onSubmit,
}: {
  title: string;
  defaultValues?: Partial<AdminContentValues>;
  onSubmit?: (values: AdminContentValues) => Promise<void> | void;
}) {
  const form = useForm<AdminContentValues>({
    resolver: zodResolver(adminContentSchema),
    defaultValues: {
      title: "",
      subject: "General",
      level: "WAEC",
      status: "draft",
      tags: "",
      ...defaultValues,
    },
  });

  async function handleSubmit(values: AdminContentValues) {
    await onSubmit?.(values);
    form.reset(values);
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="surface rounded-[28px] p-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div>
          <input {...form.register("title")} placeholder="Title" className="w-full rounded-2xl border border-[var(--border)] px-4 py-3 outline-none" />
          {form.formState.errors.title ? <p className="mt-2 text-xs text-red-500">{form.formState.errors.title.message}</p> : null}
        </div>
        <input {...form.register("subject")} placeholder="Subject" className="rounded-2xl border border-[var(--border)] px-4 py-3 outline-none" />
        <input {...form.register("level")} placeholder="Level" className="rounded-2xl border border-[var(--border)] px-4 py-3 outline-none" />
        <select {...form.register("status")} className="rounded-2xl border border-[var(--border)] px-4 py-3 outline-none">
          <option value="draft">draft</option>
          <option value="published">published</option>
          <option value="archived">archived</option>
        </select>
        <input {...form.register("tags")} placeholder="Tags" className="rounded-2xl border border-[var(--border)] px-4 py-3 outline-none md:col-span-2" />
      </div>
      <button type="submit" className="mt-5 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
        Save
      </button>
    </form>
  );
}
