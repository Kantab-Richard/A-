"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function UploadModal({
  title = "Upload File",
  triggerLabel = "Upload",
}: {
  title?: string;
  triggerLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold">
        {triggerLabel}
      </button>
      {open ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="surface w-full max-w-xl rounded-[28px] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{title}</h2>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-[var(--surface-muted)]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] p-10 text-center text-sm text-slate-500">
              Drag and drop files here or connect this modal to Firebase/Cloudinary upload actions.
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
