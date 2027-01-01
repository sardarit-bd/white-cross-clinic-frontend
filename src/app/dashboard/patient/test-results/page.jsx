"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { card, PageHeader, SearchBox } from "@/components/modules/dashboard/patient/PatientUI";
import { usePatientFiles, downloadPatientFile, formatFileDate } from "@/hooks/usePatientFiles";

export default function PatientTestResults() {
  const { files, isLoading, isError } = usePatientFiles("result");
  const [query, setQuery] = useState("");

  const filtered = files.filter((t) =>
    `${t.title} ${t.uploadedBy ?? ""}`.toLowerCase().includes(query.toLowerCase())
  );
  const emptyMessage =
    (isLoading && "Loading test results...") ||
    (isError && "Could not load test results.") ||
    (filtered.length === 0 && "No test results found");

  return (
    <div className="space-y-6">
      <PageHeader title="Test Results" subtitle="Your laboratory and diagnostic results" />

      <SearchBox value={query} onChange={setQuery} placeholder="Search by test or staff" />

      <div className={`${card} overflow-x-auto p-5`}>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
              <th className="py-2 pr-3 font-medium">Test</th>
              <th className="py-2 pr-3 font-medium">Date</th>
              <th className="py-2 pr-3 font-medium">Uploaded by</th>
              <th className="py-2 font-medium">Results</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-b border-[var(--borderLight)] transition-colors hover:bg-[var(--brandColorLight)]">
                <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{t.title}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{formatFileDate(t.createdAt)}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{t.uploadedBy ?? "-"}</td>
                <td className="py-3">
                  <button
                    onClick={() => downloadPatientFile(t.id, `${t.title.replace(/\.pdf$/i, "")}.pdf`)}
                    className="flex items-center gap-1.5 rounded-lg border border-[var(--brandColor)] px-3 py-1.5 text-xs font-medium text-[var(--brandColor)] transition-colors hover:bg-[var(--brandColorLight)]"
                  >
                    <Download size={14} /> Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {emptyMessage && (
          <p className="py-8 text-center text-[var(--textLight)]">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
}
