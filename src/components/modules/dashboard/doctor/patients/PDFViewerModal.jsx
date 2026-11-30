"use client";

import { X, ArrowLeft, ArrowRight } from "lucide-react";

export default function PDFViewerModal({ files, index, onClose, onPrev, onNext }) {
  const file = files[index];

  return (
    <div className="animate-fadeIn fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="animate-slideUp relative flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadowStrong)]">

        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--borderLight)] px-5 py-3">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-[var(--textDark)]">{file.title}</h2>
            <p className="text-xs text-[var(--textLight)]">
              Report {index + 1} of {files.length}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 text-[var(--textMedium)] transition-colors hover:bg-[var(--bgGray)]"
          >
            <X size={22} />
          </button>
        </div>

        {/* PDF Viewer */}
        <iframe
          src={file.url}
          title={file.title}
          className="w-full flex-1 border-0 bg-[var(--bgGray)]"
        />

        {/* Navigation */}
        <div className="flex justify-between border-t border-[var(--borderLight)] p-3">
          <button
            onClick={onPrev}
            className="flex items-center gap-2 rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
          >
            <ArrowLeft size={16} /> Prev
          </button>

          <button
            onClick={onNext}
            className="flex items-center gap-2 rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
          >
            Next <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}