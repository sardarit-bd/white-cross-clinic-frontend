"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Pill } from "lucide-react";
import {
  card,
  Badge,
  PageHeader,
  FilterTabs,
} from "@/components/modules/dashboard/patient/PatientUI";

const initialPrescriptions = [
  { id: 1, drug: "Amoxicillin", dose: "500 mg", frequency: "3 times a day", doctor: "Dr. Smith", issued: "20 Nov 2026", refillsLeft: 1, status: "Active", requested: false },
  { id: 2, drug: "Metformin", dose: "850 mg", frequency: "Twice a day with meals", doctor: "Dr. Priya Patel", issued: "05 Nov 2026", refillsLeft: 3, status: "Active", requested: false },
  { id: 3, drug: "Vitamin D3", dose: "1000 IU", frequency: "Once a day", doctor: "Dr. Smith", issued: "12 Nov 2026", refillsLeft: 0, status: "Active", requested: false },
  { id: 4, drug: "Ibuprofen", dose: "400 mg", frequency: "As needed", doctor: "Dr. Smith", issued: "02 Aug 2026", refillsLeft: 0, status: "Completed", requested: false },
  { id: 5, drug: "Paracetamol", dose: "500 mg", frequency: "Every 6 hours as needed", doctor: "Dr. Priya Patel", issued: "18 Jun 2026", refillsLeft: 0, status: "Completed", requested: false },
];

export default function PatientPrescriptions() {
  const [items, setItems] = useState(initialPrescriptions);
  const [tab, setTab] = useState("Active");

  const requestRefill = (id) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, requested: true } : p)));
    toast.success("Demo: refill request sent to your doctor");
  };

  const shown = items.filter((p) => p.status === tab);

  return (
    <div className="space-y-6">
      <PageHeader title="Prescriptions" subtitle="Your current and past medications" />

      <FilterTabs options={["Active", "Completed"]} value={tab} onChange={setTab} />

      <div className="space-y-4">
        {shown.map((p) => (
          <div key={p.id} className={`${card} flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between`}>
            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--brandColorLight)] text-[var(--brandColor)]">
                <Pill size={20} />
              </div>
              <div>
                <p className="font-semibold text-[var(--textDark)]">
                  {p.drug} <span className="font-normal text-[var(--textLight)]">({p.dose})</span>
                </p>
                <p className="text-sm text-[var(--textLight)]">{p.frequency}</p>
                <p className="text-xs text-[var(--textLight)]">
                  Prescribed by {p.doctor} on {p.issued}
                  {p.status === "Active" && ` · ${p.refillsLeft} refill${p.refillsLeft === 1 ? "" : "s"} left`}
                </p>
              </div>
            </div>

            <div>
              {p.status === "Completed" ? (
                <Badge tone="gray">Completed</Badge>
              ) : p.requested ? (
                <Badge tone="yellow">Refill requested</Badge>
              ) : p.refillsLeft > 0 ? (
                <button
                  onClick={() => requestRefill(p.id)}
                  className="rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
                >
                  Request refill
                </button>
              ) : (
                <Badge tone="gray">No refills left</Badge>
              )}
            </div>
          </div>
        ))}
        {shown.length === 0 && (
          <p className="py-8 text-center text-[var(--textLight)]">No prescriptions found</p>
        )}
      </div>
    </div>
  );
}