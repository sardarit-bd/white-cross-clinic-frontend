"use client";

import { useState } from "react";
import { Droplet, AlertTriangle, HeartPulse, CalendarCheck } from "lucide-react";
import {
  card,
  Badge,
  PageHeader,
  StatCard,
  FilterTabs,
  SearchBox,
} from "@/components/modules/dashboard/patient/PatientUI";

const snapshot = [
  { title: "Blood Group", value: "O+", color: "var(--brandColor)", icon: Droplet },
  { title: "Allergies", value: "Penicillin", color: "var(--brandRed)", icon: AlertTriangle },
  { title: "Conditions", value: "Hypertension", color: "var(--brandColorDark)", icon: HeartPulse },
  { title: "Last Visit", value: "12 Nov 2026", color: "var(--brandAccent)", icon: CalendarCheck },
];

const records = [
  { id: 1, date: "12 Nov 2026", type: "Consultation", title: "GP follow-up", provider: "Dr. Smith", summary: "Blood pressure reviewed. Continue current medication and recheck in 4 weeks." },
  { id: 2, date: "28 Oct 2026", type: "Vitals", title: "Routine vitals check", provider: "Nurse Emily Davis", summary: "BP 120/80, heart rate 72 bpm, SpO2 98%, temperature 36.7°C." },
  { id: 3, date: "15 Sep 2026", type: "Vaccination", title: "Seasonal flu vaccine", provider: "Nurse Emily Davis", summary: "Administered in the left arm. No immediate reaction recorded." },
  { id: 4, date: "02 Aug 2026", type: "Procedure", title: "Minor wound dressing", provider: "Nurse Emily Davis", summary: "Wound cleaned and dressed. Review advised if redness or swelling develops." },
  { id: 5, date: "18 Jun 2026", type: "Consultation", title: "Annual health review", provider: "Dr. Priya Patel", summary: "General check-up completed. Lifestyle advice given and blood tests requested." },
];

const typeTone = { Consultation: "blue", Vitals: "green", Vaccination: "yellow", Procedure: "gray" };
const types = ["All", "Consultation", "Vitals", "Vaccination", "Procedure"];

export default function PatientMedicalRecords() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  const filtered = records.filter(
    (r) =>
      (type === "All" || r.type === type) &&
      `${r.title} ${r.provider} ${r.summary}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Medical Records" subtitle="Your health summary and visit history" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {snapshot.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      <SearchBox value={query} onChange={setQuery} placeholder="Search records, doctors or notes" />
      <FilterTabs options={types} value={type} onChange={setType} />

      <div className="space-y-4">
        {filtered.map((r) => (
          <div key={r.id} className={`${card} p-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <Badge tone={typeTone[r.type]}>{r.type}</Badge>
                <p className="font-semibold text-[var(--textDark)]">{r.title}</p>
              </div>
              <p className="text-sm text-[var(--textLight)]">{r.date}</p>
            </div>
            <p className="mt-2 text-sm text-[var(--textMedium)]">{r.summary}</p>
            <p className="mt-1 text-xs text-[var(--textLight)]">{r.provider}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-[var(--textLight)]">No records found</p>
        )}
      </div>
    </div>
  );
}