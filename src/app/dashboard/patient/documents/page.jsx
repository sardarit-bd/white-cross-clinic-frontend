"use client";

import { useRef, useState } from "react";
import { FileText, Download, Trash2, Upload } from "lucide-react";
import {
  card,
  rowStyle,
  PageHeader,
  FilterTabs,
  SearchBox,
} from "@/components/modules/dashboard/patient/PatientUI";
import { usePatientFiles, downloadPatientFile, formatFileDate } from "@/hooks/usePatientFiles";

const categories = ["All", "Reports", "Letters", "Insurance", "Other"];

export default function PatientDocuments() {
  const fileInput = useRef(null);
  const { files, isLoading, isError, upload, remove } = usePatientFiles("document");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = files.filter(
    (d) =>
      (category === "All" || d.category === category) &&
      d.title.toLowerCase().includes(query.toLowerCase())
  );
  const emptyMessage =
    (isLoading && "Loading documents...") ||
    (isError && "Could not load documents.") ||
    (filtered.length === 0 && "No documents found");

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) upload(file);
    e.target.value = "";
  };

  const removeDoc = (id) => {
    if (window.confirm("Delete this document?")) remove(id);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Documents" subtitle="Your reports, letters and uploaded files">
        <button
          onClick={() => fileInput.current?.click()}
          className="flex items-center gap-2 rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
        >
          <Upload size={16} /> Upload document
        </button>
        <input ref={fileInput} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleUpload} />
      </PageHeader>

      <SearchBox value={query} onChange={setQuery} placeholder="Search documents" />
      <FilterTabs options={categories} value={category} onChange={setCategory} />

      <div className={`${card} space-y-3 p-5`}>
        {filtered.map((d) => (
          <div key={d.id} className={`${rowStyle} flex items-center gap-3`}>
            <FileText size={20} className="shrink-0 text-[var(--brandColor)]" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[var(--textDark)]">{d.title}</p>
              <p className="text-xs text-[var(--textLight)]">
                {d.category} · {formatFileDate(d.createdAt)} · {Math.ceil(d.size / 1024)} KB
              </p>
            </div>
            <button
              onClick={() => downloadPatientFile(d.id, d.title)}
              aria-label={`Download ${d.title}`}
              className="rounded-lg p-2 text-[var(--textMedium)] transition-colors hover:bg-[var(--bgGray)] hover:text-[var(--brandColor)]"
            >
              <Download size={18} />
            </button>
            <button
              onClick={() => removeDoc(d.id)}
              aria-label={`Delete ${d.title}`}
              className="rounded-lg p-2 text-[var(--textMedium)] transition-colors hover:bg-[var(--bgGray)] hover:text-[var(--brandRed)]"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {emptyMessage && (
          <p className="py-8 text-center text-[var(--textLight)]">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
}
