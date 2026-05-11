"use client";

import { ReactNode, useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { DataTable } from "@/components/admin/DataTable";
import { TextEditor } from "@/components/admin/TextEditor";
import { TopicTreeEditor } from "@/components/admin/TopicTreeEditor";
import { getBackendApiUrl } from "@/lib/backend-api";

type Option = { label: string; value: string };
type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "number" | "richtext" | "topicTree";
  placeholder?: string;
  options?: Option[];
};

function schemaForField(field: FieldConfig) {
  if (field.type === "number") {
    return z.coerce.number();
  }

  return z.string().min(1, `${field.label} is required`);
}

function normalizeId<T extends { _id?: unknown; id?: unknown }>(document: T) {
  return {
    ...document,
    _id: String(document._id ?? document.id),
  };
}

export function AdminCollectionClient<TItem extends Record<string, any>>({
  title,
  description,
  endpoint,
  initialItems,
  fields,
  columns,
  toFormValues,
  toPayload,
  renderRow,
}: {
  title: string;
  description: string;
  endpoint: string;
  initialItems: TItem[];
  fields: FieldConfig[];
  columns: string[];
  toFormValues: (item?: TItem | null) => Record<string, any>;
  toPayload: (values: Record<string, any>, editingItem?: TItem | null) => Record<string, unknown>;
  renderRow: (item: TItem) => ReactNode[];
}) {
  const { data: session } = useSession();
  const [items, setItems] = useState(initialItems);
  const [editingItem, setEditingItem] = useState<TItem | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const schema = useMemo(
    () => z.object(Object.fromEntries(fields.map((field) => [field.name, schemaForField(field)]))),
    [fields],
  );

  const form = useForm<Record<string, any>>({
    resolver: zodResolver(schema),
    defaultValues: toFormValues(null),
  });

  useEffect(() => {
    form.reset(toFormValues(editingItem));
  }, [editingItem, form, toFormValues]);

  async function submit(values: Record<string, any>) {
    if (!session?.accessToken) return;

    const response = await fetch(
      getBackendApiUrl(editingItem ? `/admin/${endpoint}/${editingItem._id}` : `/admin/${endpoint}`),
      {
        method: editingItem ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(toPayload(values, editingItem)),
      },
    );

    if (!response.ok) {
      setMessage("We couldn't save this record. Double-check the fields and try again.");
      return;
    }

    const result = await response.json();
    setItems((current) =>
      editingItem
        ? current.map((item) => (item._id === editingItem._id ? (normalizeId(result.data) as TItem) : item))
        : [(normalizeId(result.data) as TItem), ...current],
    );
    setEditingItem(null);
    setMessage(editingItem ? "Record updated successfully." : "Record created successfully.");
    form.reset(toFormValues(null));
  }

  async function archive(id: string) {
    if (!session?.accessToken) return;

    const response = await fetch(getBackendApiUrl(`/admin/${endpoint}/${id}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    if (!response.ok) {
      setMessage("We couldn't archive this record.");
      return;
    }

    const result = await response.json();
    setItems((current) => current.map((item) => (item._id === id ? (normalizeId(result.data) as TItem) : item)));
    setMessage("Record archived.");
  }

  return (
    <div className="space-y-6">
      <div className="surface rounded-[28px] p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-3 text-sm text-slate-500">{description}</p>
          </div>
          {editingItem ? (
            <button type="button" className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold" onClick={() => setEditingItem(null)}>
              Cancel edit
            </button>
          ) : null}
        </div>
        <form onSubmit={form.handleSubmit(submit)} className="mt-6 grid gap-4 md:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name} className={field.type === "textarea" || field.type === "richtext" || field.type === "topicTree" ? "md:col-span-2" : ""}>
              <label className="mb-2 block text-sm font-semibold">{field.label}</label>
              {field.type === "topicTree" ? (
                <Controller
                  control={form.control}
                  name={field.name}
                  render={({ field: controllerField }) => (
                    <TopicTreeEditor
                      value={Array.isArray(controllerField.value) ? controllerField.value : []}
                      onChange={controllerField.onChange}
                    />
                  )}
                />
              ) : field.type === "richtext" ? (
                <Controller
                  control={form.control}
                  name={field.name}
                  render={({ field: controllerField }) => (
                    <TextEditor
                      value={String(controllerField.value ?? "")}
                      onChange={controllerField.onChange}
                      placeholder={field.placeholder}
                    />
                  )}
                />
              ) : field.type === "textarea" ? (
                <textarea
                  {...form.register(field.name)}
                  rows={5}
                  placeholder={field.placeholder}
                  className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                />
              ) : field.type === "select" ? (
                <select
                  {...form.register(field.name)}
                  className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                >
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type === "number" ? "number" : "text"}
                  {...form.register(field.name)}
                  placeholder={field.placeholder}
                  className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none dark:bg-slate-950"
                />
              )}
              {form.formState.errors[field.name] ? (
                <p className="mt-2 text-xs text-red-500">{String(form.formState.errors[field.name]?.message ?? "")}</p>
              ) : null}
            </div>
          ))}
          <div className="md:col-span-2 flex flex-wrap gap-3">
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
              <Plus className="h-4 w-4" />
              {editingItem ? "Update record" : "Create record"}
            </button>
            {message ? <p className="self-center text-sm text-[var(--brand)]">{message}</p> : null}
          </div>
        </form>
      </div>
      <DataTable
        columns={[...columns, "Actions"]}
        rows={items.map((item) => [
          ...renderRow(item),
          <div key={`${item._id}-actions`} className="flex gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold"
              onClick={() => setEditingItem(item)}
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600"
              onClick={() => archive(item._id)}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Archive
            </button>
          </div>,
        ])}
      />
    </div>
  );
}
