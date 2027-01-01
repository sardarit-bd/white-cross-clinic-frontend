"use client";

import { useState } from "react";
import { Pill } from "lucide-react";
import {
  card,
  Badge,
  PageHeader,
  FilterTabs,
} from "@/components/modules/dashboard/patient/PatientUI";
import { usePatientPrescriptions } from "@/hooks/usePatientPortal";

const statusBadges = {
  active: { label: "Active", tone: "green" },
  completed: { label: "Completed", tone: "gray" },
  cancelled: { label: "Cancelled", tone: "red" },
};

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function PatientPrescriptions() {
  const { data: items = [], isLoading, isError } = usePatientPrescriptions();
  const [tab, setTab] = useState("Active");

  const shown = items.filter((p) => (p.status === "active") === (tab === "Active"));
  const emptyMessage =
    (isLoading && "Loading prescriptions...") ||
    (isError && "Could not load prescriptions.") ||
    (shown.length === 0 && "No prescriptions found");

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
                  {p.medication} <span className="font-normal text-[var(--textLight)]">({p.dose})</span>
                </p>
                <p className="text-sm text-[var(--textLight)]">{p.instructions}</p>
                <p className="text-xs text-[var(--textLight)]">
                  Prescribed by {p.doctor} on {formatDate(p.issuedOn)}
                </p>
              </div>
            </div>

            <Badge tone={statusBadges[p.status].tone}>{statusBadges[p.status].label}</Badge>
          </div>
        ))}
        {emptyMessage && (
          <p className="py-8 text-center text-[var(--textLight)]">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
}
