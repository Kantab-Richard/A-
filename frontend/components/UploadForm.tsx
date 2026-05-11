"use client";

import { CloudUpload, FileText, Presentation } from "lucide-react";
import { useSession } from "next-auth/react";
import { useState } from "react";

import { uploadLearningResource, validateResourceFile } from "@/lib/storage";

type UploadFormProps = {
  tutorials: Array<{ _id: string; title: string }>;
};

export function UploadForm({ tutorials }: UploadFormProps) {
  const { data: session } = useSession();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Workbook");
  const [tutorialId, setTutorialId] = useState("");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setStatus("Choose a file first.");
      return;
    }

    try {
      validateResourceFile(file);
      setStatus("Uploading file...");
      const timestamp = Date.now();
      const path = `resources/${timestamp}-${file.name}`;
      const fileUrl = await uploadLearningResource(file, path, setProgress);
      const type = file.type === "application/pdf" ? "pdf" : "slide";

      await fetch("/api/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          category,
          tutorialId: tutorialId || undefined,
          type,
          fileUrl,
          createdBy: session?.user?.id ?? "anonymous",
        }),
      });

      setStatus("Resource uploaded successfully.");
      setFile(null);
      setTitle("");
      setDescription("");
      setProgress(0);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload failed.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="surface rounded-[28px] p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Upload Learning Resource</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Upload PDFs or PowerPoint files and attach them to tutorials or keep them as standalone resources.
        </p>
      </div>

      <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] text-center">
        <CloudUpload className="mb-3 h-8 w-8 text-[var(--brand)]" />
        <p className="font-semibold">Drag and drop a PDF or slide deck</p>
        <p className="mt-2 text-sm text-slate-500">Files are validated before upload. Max size 20MB.</p>
        <input
          type="file"
          className="hidden"
          accept=".pdf,.ppt,.pptx,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
        />
      </label>

      {file && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[var(--surface-muted)] p-4 text-sm">
          {file.type === "application/pdf" ? <FileText className="h-5 w-5" /> : <Presentation className="h-5 w-5" />}
          <div>
            <p className="font-semibold">{file.name}</p>
            <p className="text-slate-500">{Math.round(file.size / 1024)} KB</p>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Resource title"
          required
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 outline-none"
        />
        <input
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="Category"
          required
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 outline-none"
        />
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Short description"
          required
          className="min-h-28 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 outline-none md:col-span-2"
        />
        <select
          value={tutorialId}
          onChange={(event) => setTutorialId(event.target.value)}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 outline-none"
        >
          <option value="">Standalone resource</option>
          {tutorials.map((tutorial) => (
            <option key={tutorial._id} value={tutorial._id}>
              {tutorial.title}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
          <div className="h-full bg-[var(--brand)] transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {status && <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{status}</p>}

      <button type="submit" className="mt-6 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
        Save Resource
      </button>
    </form>
  );
}
