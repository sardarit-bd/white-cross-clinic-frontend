"use client";

import { useState } from "react";
import { Pill, CheckCircle2, XCircle, Search, Plus } from "lucide-react";
import QuickActionModal from "@/components/modules/dashboard/doctor/QuickActionModal";
import {
  initialPrescriptions,
  prescriptionPatients,
} from "@/components/modules/dashboard/doctor/prescriptionsDemoData";

const card = "rounded-xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";

const statusStyle = {
  active: "bg-green-100 text-green-800 border-green-200",
  completed: "bg-blue-100 text-blue-800 border-blue-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
};

const statusLabel = {
  active: "Active",
  completed: "Completed",
  cancelled: "Cancelled",
};

function StatCard({ title, value, color, icon: Icon }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[var(--borderSoft)] bg-white p-4 shadow-[var(--shadowSoft)]">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
        style={{ background: color }}
      >
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs text-[var(--textLight)]">{title}</p>
        <p className="text-2xl font-extrabold text-[var(--textDark)]">{value}</p>
      </div>
    </div>
  );
}

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (text) => {
    setToast(text);
    setTimeout(() => setToast(""), 3000);
  };

  const setStatus = (id, status) =>
    setPrescriptions((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));

  const handleCreate = (values) => {
    const issuedOn = new Date().toISOString().split("T")[0];
    setPrescriptions((prev) => [
      {
        id: Date.now(),
        issuedOn,
        patient: values.patient,
        medication: values.medication,
        dose: values.dose,
        instructions: values.instructions || "",
        status: "active",
      },
      ...prev,
    ]);
    setShowForm(false);
    showToast("Prescription issued (demo data).");
  };

  const count = (status) => prescriptions.filter((p) => p.status === status).length;

  const term = search.trim().toLowerCase();
  const visible = prescriptions.filter((p) => {
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    const matchesSearch =
      !term ||
      p.patient.toLowerCase().includes(term) ||
      p.medication.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--textDark)]">Prescriptions</h1>
          <p className="text-sm text-[var(--textLight)]">
            Issue, review and manage patient prescriptions
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
        >
          <Plus size={16} /> New prescription
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Active" value={count("active")} color="var(--brandAccent)" icon={Pill} />
        <StatCard title="Completed" value={count("completed")} color="var(--brandColor)" icon={CheckCircle2} />
        <StatCard title="Cancelled" value={count("cancelled")} color="var(--brandRed)" icon={XCircle} />
      </div>

      {/* List */}
      <section className={`${card} p-5`}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold text-[var(--textDark)]">All prescriptions</h2>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--textMuted)]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient or medication…"
                className="w-full rounded-lg border border-[var(--borderLight)] py-2 pl-9 pr-3 text-sm outline-none focus:border-[var(--brandColor)] sm:w-64"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="rounded-lg border border-[var(--borderLight)] px-3 py-2 text-sm outline-none focus:border-[var(--brandColor)]"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="py-10 text-center text-sm text-[var(--textLight)]">
            No prescriptions match your search. Clear the search or change the status filter.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                  <th className="py-2 pr-3 font-medium">Issued</th>
                  <th className="py-2 pr-3 font-medium">Patient</th>
                  <th className="py-2 pr-3 font-medium">Medication</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-[var(--borderLight)] transition-colors hover:bg-[var(--brandColorLight)]"
                  >
                    <td className="whitespace-nowrap py-3 pr-3 text-[var(--textLight)]">{p.issuedOn}</td>
                    <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{p.patient}</td>
                    <td className="py-3 pr-3">
                      <p className="font-medium text-[var(--textDark)]">{p.medication}</p>
                      <p className="text-xs text-[var(--textLight)]">{p.dose}</p>
                      {p.instructions && (
                        <p className="text-xs text-[var(--textMuted)]">{p.instructions}</p>
                      )}
                    </td>
                    <td className="py-3 pr-3">
                      <span className={`rounded-full border px-2 py-1 text-xs font-medium ${statusStyle[p.status]}`}>
                        {statusLabel[p.status]}
                      </span>
                    </td>
                    <td className="py-3">
                      {p.status === "active" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => setStatus(p.id, "completed")}
                            className="rounded-lg bg-[var(--brandAccent)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--btnAccentHover)]"
                          >
                            Complete
                          </button>
                          <button
                            onClick={() => setStatus(p.id, "cancelled")}
                            className="rounded-lg border border-[var(--borderLight)] px-3 py-1.5 text-xs font-medium text-[var(--brandRed)] hover:bg-red-50"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {showForm && (
        <QuickActionModal
          key="prescription"
          actionKey="prescription"
          patients={prescriptionPatients}
          onClose={() => setShowForm(false)}
          onSubmit={handleCreate}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-lg bg-[var(--textDark)] px-4 py-3 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}