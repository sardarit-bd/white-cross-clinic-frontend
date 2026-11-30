"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { FileText, Download, Trash2, Upload } from "lucide-react";
import {
  card,
  rowStyle,
  PageHeader,
  FilterTabs,
  SearchBox,
} from "@/components/modules/dashboard/patient/PatientUI";

const initialDocs = [
  { id: 1, name: "Blood test report.pdf", category: "Reports", date: "27 Nov 2026", size: "212 KB" },
  { id: 2, name: "Referral letter - Cardiology.pdf", category: "Letters", date: "20 Nov 2026", size: "96 KB" },
  { id: 3, name: "Insurance policy summary.pdf", category: "Insurance", date: "3 Nov 2026", size: "340 KB" },
  { id: 4, name: "Vaccination certificate.pdf", category: "Reports", date: "15 Sep 2026", size: "128 KB" },
  { id: 5, name: "Fit note.pdf", category: "Letters", date: "10 Sep 2026", size: "74 KB" },
];

const categories = ["All", "Reports", "Letters", "Insurance", "Other"];

export default function PatientDocuments() {
  const fileInput = useRef(null);
  const [docs, setDocs] = useState(initialDocs);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = docs.filter(
    (d) =>
      (category === "All" || d.category === category) &&
      d.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = Math.max(1, Math.round(file.size / 1024));
    const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    setDocs((prev) => [{ id: Date.now(), name: file.name, category: "Other", date, size: `${kb} KB` }, ...prev]);
    toast.success("Demo: document added to this list");
    e.target.value = "";
  };

  const removeDoc = (id) => setDocs((prev) => prev.filter((d) => d.id !== id));

  return (
    <div className="space-y-6">
      <PageHeader title="Documents" subtitle="Your reports, letters and uploaded files">
        <button
          onClick={() => fileInput.current?.click()}
          className="flex items-center gap-2 rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
        >
          <Upload size={16} /> Upload document
        </button>
        <input ref={fileInput} type="file" className="hidden" onChange={handleUpload} />
      </PageHeader>

      <SearchBox value={query} onChange={setQuery} placeholder="Search documents" />
      <FilterTabs options={categories} value={category} onChange={setCategory} />

      <div className={`${card} space-y-3 p-5`}>
        {filtered.map((d) => (
          <div key={d.id} className={`${rowStyle} flex items-center gap-3`}>
            <FileText size={20} className="shrink-0 text-[var(--brandColor)]" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[var(--textDark)]">{d.name}</p>
              <p className="text-xs text-[var(--textLight)]">
                {d.category} · {d.date} · {d.size}
              </p>
            </div>
            <button
              onClick={() => toast("Demo: download would start here")}
              aria-label={`Download ${d.name}`}
              className="rounded-lg p-2 text-[var(--textMedium)] transition-colors hover:bg-[var(--bgGray)] hover:text-[var(--brandColor)]"
            >
              <Download size={18} />
            </button>
            <button
              onClick={() => removeDoc(d.id)}
              aria-label={`Delete ${d.name}`}
              className="rounded-lg p-2 text-[var(--textMedium)] transition-colors hover:bg-[var(--bgGray)] hover:text-[var(--brandRed)]"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-[var(--textLight)]">No documents found</p>
        )}
      </div>
    </div>
  );
}