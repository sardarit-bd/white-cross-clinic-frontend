"use client";

import { useState } from "react";
import { HeartPulse, CalendarCheck } from "lucide-react";
import {
  card,
  PageHeader,
  StatCard,
  SearchBox,
} from "@/components/modules/dashboard/patient/PatientUI";
import { usePatientMedicalRecords } from "@/hooks/usePatientPortal";

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function PatientMedicalRecords() {
  const { data: records = [], isLoading, isError } = usePatientMedicalRecords();
  const [query, setQuery] = useState("");

  const filtered = records.filter((r) =>
    `${r.condition} ${r.doctor}`.toLowerCase().includes(query.toLowerCase())
  );
  const conditions = [...new Set(records.map((r) => r.condition))].join(", ") || "-";
  const lastUpdated = records[0] ? formatDate(records[0].updatedAt) : "-";
  const emptyMessage =
    (isLoading && "Loading records...") ||
    (isError && "Could not load records.") ||
    (filtered.length === 0 && "No records found");

  return (
    <div className="space-y-6">
      <PageHeader title="Medical Records" subtitle="Your health summary" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatCard title="Conditions" value={conditions} color="var(--brandColorDark)" icon={HeartPulse} />
        <StatCard title="Last Updated" value={lastUpdated} color="var(--brandAccent)" icon={CalendarCheck} />
      </div>

      <SearchBox value={query} onChange={setQuery} placeholder="Search records or doctors" />

      <div className="space-y-4">
        {filtered.map((r) => (
          <div key={r.id} className={`${card} p-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-[var(--textDark)]">{r.condition}</p>
              <p className="text-sm text-[var(--textLight)]">{formatDate(r.updatedAt)}</p>
            </div>
            <p className="mt-1 text-xs text-[var(--textLight)]">Dr. {r.doctor}</p>
          </div>
        ))}
        {emptyMessage && (
          <p className="py-8 text-center text-[var(--textLight)]">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
}
