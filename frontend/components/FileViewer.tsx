import { Download } from "lucide-react";

import { Resource } from "@/types";
import { formatDate } from "@/lib/utils";

type FileViewerProps = {
  resource: Resource;
};

export function FileViewer({ resource }: FileViewerProps) {
  const isSlide = resource.type === "slide";
  const officeUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(resource.fileUrl)}`;
  const viewerUrl = isSlide ? officeUrl : resource.fileUrl;

  return (
    <div className="space-y-6">
      <div className="surface rounded-[28px] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-3 flex gap-2 text-sm">
              <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 font-semibold text-[var(--brand-dark)]">
                {resource.type.toUpperCase()}
              </span>
              <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1">{resource.category}</span>
            </div>
            <h1 className="text-3xl font-bold">{resource.title}</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
              {resource.description}
            </p>
            <p className="mt-3 text-sm text-slate-500">Uploaded {formatDate(resource.createdAt)}</p>
          </div>
          <a
            href={resource.fileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white"
          >
            <Download className="h-4 w-4" />
            Download
          </a>
        </div>
      </div>

      <div className="surface overflow-hidden rounded-[28px]">
        <iframe
          title={resource.title}
          src={viewerUrl}
          className="h-[78vh] w-full bg-white"
          allow="autoplay"
        />
      </div>
    </div>
  );
}
