"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { card, inputClass, primaryBtn, outlineBtn, StatusBadge, PageHeader, Field } from "@/components/modules/dashboard/receptionist/ReceptionUI";
import { useDoctors, useFrontDeskAppointments, usePatientSearch, todayKey } from "@/hooks/useReception";

const emptyWalkIn = { patientId: "", doctorId: "" };
const statusLabels = { scheduled: "Scheduled", waiting: "Waiting", in_consultation: "With Doctor" };

const formatTime = (time) =>
  new Date("1970-01-01T" + time).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

export default function ReceptionCheckInPage() {
  const [query, setQuery] = useState("");
  const [walkIn, setWalkIn] = useState(emptyWalkIn);
  const [search, setSearch] = useState("");
  const { data: patients = [] } = usePatientSearch(search);
  const { data: doctors = [] } = useDoctors();
  const { items, book, updateStatus } = useFrontDeskAppointments();

  const today = items
    .filter((a) => a.date === todayKey())
    .map((a) => ({
      id: a.id,
      patient: a.patient.firstName + " " + a.patient.lastName,
      doctor: a.doctorName,
      service: a.reason || "-",
      time: formatTime(a.time),
      status: statusLabels[a.status],
    }));

  const awaiting = today.filter(
    (a) => a.status === "Scheduled" && a.patient.toLowerCase().includes(query.toLowerCase()),
  );
  const queue = today.filter((a) => a.status === "Waiting" || a.status === "With Doctor");

  const checkIn = (appt) =>
    updateStatus(
      { id: appt.id, status: "waiting" },
      { onSuccess: () => toast.success(`${appt.patient} checked in`) },
    );

  const addWalkIn = (e) => {
    e.preventDefault();
    if (!walkIn.patientId || !walkIn.doctorId) {
      toast.error("Select a patient and a doctor");
      return;
    }
    book(
      {
        ...walkIn,
        date: todayKey(),
        time: new Date().toTimeString().slice(0, 5),
        reason: "Walk-in",
      },
      {
        onSuccess: (response) => {
          updateStatus(
            { id: response.data.data.id, status: "waiting" },
            { onSuccess: () => toast.success("Added to the waiting room") },
          );
          setWalkIn(emptyWalkIn);
          setSearch("");
        },
      },
    );
  };

  const sendToDoctor = (id) => updateStatus({ id, status: "in_consultation" });

  const finish = (id) => updateStatus({ id, status: "consulted" });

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
              <Field label="Patient">
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setWalkIn({ ...walkIn, patientId: "" });
                  }}
                  placeholder="Search name, phone or email"
                  className={inputClass}
                />
                <select
                  value={walkIn.patientId}
                  onChange={(e) => setWalkIn({ ...walkIn, patientId: e.target.value })}
                  className={`${inputClass} mt-2`}
                >
                  <option value="">Select patient</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.firstName} {p.lastName} ({p.email})
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Doctor">
                <select
                  value={walkIn.doctorId}
                  onChange={(e) => setWalkIn({ ...walkIn, doctorId: e.target.value })}
                  className={inputClass}
                >
                  <option value="">Select doctor</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.firstName} {d.lastName}
                    </option>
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
                      {q.doctor} · booked for {q.time}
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
