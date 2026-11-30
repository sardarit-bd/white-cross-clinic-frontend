"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { card, inputClass, primaryBtn, outlineBtn, StatusBadge, PageHeader, Field } from "@/components/modules/dashboard/receptionist/ReceptionUI";
import {
  initialAppointments,
  initialQueue,
  doctors,
  nowTime,
} from "@/components/modules/dashboard/receptionist/receptionistDemoData";

export default function ReceptionCheckInPage() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [queue, setQueue] = useState(initialQueue);
  const [query, setQuery] = useState("");
  const [walkIn, setWalkIn] = useState({ patient: "", doctor: doctors[0] });

  const awaiting = appointments.filter(
    (a) =>
      a.day === 0 &&
      (a.status === "Scheduled" || a.status === "Confirmed") &&
      a.patient.toLowerCase().includes(query.toLowerCase()),
  );

  const checkIn = (appt) => {
    setAppointments((prev) => prev.map((a) => (a.id === appt.id ? { ...a, status: "Checked In" } : a)));
    setQueue((prev) => [
      ...prev,
      { id: Date.now(), patient: appt.patient, doctor: appt.doctor, arrived: nowTime(), status: "Waiting" },
    ]);
    toast.success(`${appt.patient} checked in`);
  };

  const addWalkIn = (e) => {
    e.preventDefault();
    if (!walkIn.patient.trim()) {
      toast.error("Enter the patient name");
      return;
    }
    setQueue((prev) => [
      ...prev,
      { id: Date.now(), patient: walkIn.patient.trim(), doctor: walkIn.doctor, arrived: nowTime(), status: "Waiting" },
    ]);
    toast.success(`${walkIn.patient.trim()} added to the waiting room`);
    setWalkIn({ patient: "", doctor: doctors[0] });
  };

  const sendToDoctor = (id) =>
    setQueue((prev) => prev.map((q) => (q.id === id ? { ...q, status: "With Doctor" } : q)));

  const finish = (id) => setQueue((prev) => prev.filter((q) => q.id !== id));

  return (
    <div className="space-y-6">
      <PageHeader title="Check-In" subtitle="Check in patients and manage the waiting room" />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <section className={`${card} p-5`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold text-[var(--textDark)]">Today&apos;s Appointments</h2>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search patient…"
                className={`${inputClass} sm:w-64`}
              />
            </div>
            <div className="space-y-3">
              {awaiting.length === 0 && (
                <p className="py-6 text-center text-sm text-[var(--textLight)]">
                  No patients waiting to be checked in.
                </p>
              )}
              {awaiting.map((a) => (
                <div
                  key={a.id}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-[var(--borderLight)] p-3 transition-colors hover:bg-[var(--brandColorLight)] sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-medium text-[var(--textDark)]">{a.patient}</p>
                    <p className="text-sm text-[var(--textLight)]">
                      {a.time} · {a.doctor} · {a.service}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={a.status} />
                    <button type="button" onClick={() => checkIn(a)} className={primaryBtn}>
                      Check in
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <form onSubmit={addWalkIn} className={`${card} p-5`}>
            <h2 className="mb-4 font-semibold text-[var(--textDark)]">Walk-in Patient</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Field label="Patient name">
                <input
                  value={walkIn.patient}
                  onChange={(e) => setWalkIn({ ...walkIn, patient: e.target.value })}
                  className={inputClass}
                />
              </Field>
              <Field label="Doctor">
                <select
                  value={walkIn.doctor}
                  onChange={(e) => setWalkIn({ ...walkIn, doctor: e.target.value })}
                  className={inputClass}
                >
                  {doctors.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </Field>
              <div className="flex items-end">
                <button type="submit" className={`${primaryBtn} w-full`}>
                  Add to waiting room
                </button>
              </div>
            </div>
          </form>
        </div>

        <section className={`${card} p-5`}>
          <h2 className="mb-4 font-semibold text-[var(--textDark)]">Waiting Room Queue</h2>
          <div className="space-y-3">
            {queue.length === 0 && (
              <p className="py-6 text-center text-sm text-[var(--textLight)]">The waiting room is empty.</p>
            )}
            {queue.map((q) => (
              <div key={q.id} className="rounded-lg border border-[var(--borderLight)] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-[var(--textDark)]">{q.patient}</p>
                    <p className="text-sm text-[var(--textLight)]">
                      {q.doctor} · arrived {q.arrived}
                    </p>
                  </div>
                  <StatusBadge status={q.status} />
                </div>
                <div className="mt-3 flex gap-2">
                  {q.status === "Waiting" && (
                    <button type="button" onClick={() => sendToDoctor(q.id)} className={outlineBtn}>
                      Send to doctor
                    </button>
                  )}
                  {q.status === "With Doctor" && (
                    <button type="button" onClick={() => finish(q.id)} className={outlineBtn}>
                      Mark done
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}