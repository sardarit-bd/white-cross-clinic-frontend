"use client";

import { useState } from "react";
import { Eye, X } from "lucide-react";
import {
  card,
  Badge,
  PageHeader,
  FilterTabs,
  SearchBox,
} from "@/components/modules/dashboard/patient/PatientUI";

const tests = [
  { id: 1, name: "Full Blood Count", date: "27 Nov 2026", orderedBy: "Dr. Smith", status: "Normal", results: [
    { param: "Haemoglobin", value: "14.2", unit: "g/dL", range: "13.0 – 17.0", flag: "Normal" },
    { param: "White cell count", value: "6.8", unit: "×10⁹/L", range: "4.0 – 11.0", flag: "Normal" },
    { param: "Platelets", value: "250", unit: "×10⁹/L", range: "150 – 400", flag: "Normal" },
  ] },
  { id: 2, name: "Lipid Profile", date: "27 Nov 2026", orderedBy: "Dr. Smith", status: "Attention", results: [
    { param: "Total cholesterol", value: "5.9", unit: "mmol/L", range: "below 5.0", flag: "High" },
    { param: "HDL cholesterol", value: "1.2", unit: "mmol/L", range: "above 1.0", flag: "Normal" },
    { param: "LDL cholesterol", value: "3.8", unit: "mmol/L", range: "below 3.0", flag: "High" },
  ] },
  { id: 3, name: "HbA1c", date: "20 Nov 2026", orderedBy: "Dr. Priya Patel", status: "Normal", results: [
    { param: "HbA1c", value: "41", unit: "mmol/mol", range: "20 – 42", flag: "Normal" },
  ] },
  { id: 4, name: "Thyroid Function", date: "20 Nov 2026", orderedBy: "Dr. Priya Patel", status: "Normal", results: [
    { param: "TSH", value: "2.1", unit: "mIU/L", range: "0.4 – 4.0", flag: "Normal" },
    { param: "Free T4", value: "14", unit: "pmol/L", range: "12 – 22", flag: "Normal" },
  ] },
  { id: 5, name: "Vitamin D", date: "12 Nov 2026", orderedBy: "Dr. Smith", status: "Attention", results: [
    { param: "25-OH Vitamin D", value: "38", unit: "nmol/L", range: "above 50", flag: "Low" },
  ] },
  { id: 6, name: "Liver Function", date: "12 Nov 2026", orderedBy: "Dr. Smith", status: "Normal", results: [
    { param: "ALT", value: "24", unit: "U/L", range: "7 – 56", flag: "Normal" },
    { param: "ALP", value: "80", unit: "U/L", range: "44 – 147", flag: "Normal" },
  ] },
  { id: 7, name: "Urea & Electrolytes", date: "30 Nov 2026", orderedBy: "Dr. Smith", status: "Pending", results: [] },
];

const statusTone = { Normal: "green", Attention: "yellow", Pending: "gray" };
const flagTone = { Normal: "green", High: "red", Low: "yellow" };
const filters = ["All", "Normal", "Attention", "Pending"];

export default function PatientTestResults() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = tests.filter(
    (t) =>
      (filter === "All" || t.status === filter) &&
      `${t.name} ${t.orderedBy}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Test Results" subtitle="Your laboratory and diagnostic results" />

      <SearchBox value={query} onChange={setQuery} placeholder="Search by test or doctor" />
      <FilterTabs options={filters} value={filter} onChange={setFilter} />

      <div className={`${card} overflow-x-auto p-5`}>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
              <th className="py-2 pr-3 font-medium">Test</th>
              <th className="py-2 pr-3 font-medium">Date</th>
              <th className="py-2 pr-3 font-medium">Ordered by</th>
              <th className="py-2 pr-3 font-medium">Status</th>
              <th className="py-2 font-medium">Results</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-b border-[var(--borderLight)] transition-colors hover:bg-[var(--brandColorLight)]">
                <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{t.name}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{t.date}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{t.orderedBy}</td>
                <td className="py-3 pr-3"><Badge tone={statusTone[t.status]}>{t.status}</Badge></td>
                <td className="py-3">
                  <button
                    onClick={() => setSelected(t)}
                    className="flex items-center gap-1.5 rounded-lg border border-[var(--brandColor)] px-3 py-1.5 text-xs font-medium text-[var(--brandColor)] transition-colors hover:bg-[var(--brandColorLight)]"
                  >
                    <Eye size={14} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="py-8 text-center text-[var(--textLight)]">No test results found</p>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-5 shadow-[var(--shadowStrong)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-[var(--textDark)]">{selected.name}</h2>
                <p className="text-sm text-[var(--textLight)]">
                  {selected.date} · Ordered by {selected.orderedBy}
                </p>
              </div>
              <button onClick={() => setSelected(null)} aria-label="Close" className="rounded-lg p-1 hover:bg-[var(--bgGray)]">
                <X size={20} />
              </button>
            </div>

            {selected.results.length === 0 ? (
              <p className="py-6 text-center text-[var(--textLight)]">Results are pending. We will notify you when they are ready.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                      <th className="py-2 pr-3 font-medium">Parameter</th>
                      <th className="py-2 pr-3 font-medium">Result</th>
                      <th className="py-2 pr-3 font-medium">Reference</th>
                      <th className="py-2 font-medium">Flag</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selected.results.map((r) => (
                      <tr key={r.param} className="border-b border-[var(--borderLight)] last:border-0">
                        <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{r.param}</td>
                        <td className="py-3 pr-3 text-[var(--textMedium)]">{r.value} {r.unit}</td>
                        <td className="py-3 pr-3 text-[var(--textLight)]">{r.range}</td>
                        <td className="py-3"><Badge tone={flagTone[r.flag]}>{r.flag}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}