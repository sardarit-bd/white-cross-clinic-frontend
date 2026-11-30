"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { card, inputClass, primaryBtn, outlineBtn, StatusBadge, PageHeader, Field } from "@/components/modules/dashboard/receptionist/ReceptionUI";
import {
  initialAppointments,
  doctors,
  services,
  timeSlots,
  getDayLabel,
} from "@/components/modules/dashboard/receptionist/receptionistDemoData";

const filters = ["All", "Scheduled", "Confirmed", "Checked In", "Cancelled"];
const dayOptions = [0, 1, 2, 3, 4, 5, 6];

const emptyForm = {
  patient: "",
  doctor: doctors[0],
  service: services[0].name,
  day: 0,
  time: timeSlots[0],
};

export default function ReceptionBookingsPage() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [form, setForm] = useState(emptyForm);
  const [filter, setFilter] = useState("All");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patient.trim()) {
      toast.error("Enter the patient name");
      return;
    }
    const clash = appointments.some(
      (a) =>
        a.doctor === form.doctor &&
        a.day === Number(form.day) &&
        a.time === form.time &&
        a.status !== "Cancelled",
    );
    if (clash) {
      toast.error("That doctor already has a booking at this time");
      return;
    }
    setAppointments([
      { id: Date.now(), ...form, patient: form.patient.trim(), day: Number(form.day), status: "Scheduled" },
      ...appointments,
    ]);
    setForm(emptyForm);
    toast.success("Appointment booked");
  };

  const updateStatus = (id, status) =>
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));

  const visible = appointments.filter((a) => filter === "All" || a.status === filter);

  return (
    <div className="space-y-6">
      <PageHeader title="Bookings" subtitle="Book, confirm and cancel appointments" />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <form onSubmit={handleSubmit} className={`${card} space-y-3 p-5`}>
          <h2 className="font-semibold text-[var(--textDark)]">New Appointment</h2>
          <Field label="Patient name *">
            <input
              value={form.patient}
              onChange={(e) => setForm({ ...form, patient: e.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Doctor">
            <select value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} className={inputClass}>
              {doctors.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </Field>
          <Field label="Service">
            <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className={inputClass}>
              {services.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Day">
              <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} className={inputClass}>
                {dayOptions.map((d) => (
                  <option key={d} value={d}>
                    {getDayLabel(d)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Time">
              <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={inputClass}>
                {timeSlots.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
          </div>
          <button type="submit" className={`${primaryBtn} w-full`}>
            Book appointment
          </button>
        </form>

        <section className={`${card} p-5 xl:col-span-2`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-[var(--textDark)]">All Appointments</h2>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    filter === f
                      ? "border-[var(--brandColor)] bg-[var(--brandColor)] text-white"
                      : "border-[var(--borderLight)] text-[var(--textMedium)] hover:bg-[var(--brandColorLight)]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                  <th className="py-2 pr-3 font-medium">Patient</th>
                  <th className="py-2 pr-3 font-medium">Doctor</th>
                  <th className="py-2 pr-3 font-medium">Service</th>
                  <th className="py-2 pr-3 font-medium">When</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-[var(--textLight)]">
                      No appointments found.
                    </td>
                  </tr>
                )}
                {visible.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-[var(--borderLight)] transition-colors last:border-0 hover:bg-[var(--brandColorLight)]"
                  >
                    <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{a.patient}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{a.doctor}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{a.service}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">
                      {getDayLabel(a.day)}, {a.time}
                    </td>
                    <td className="py-3 pr-3">
                      <StatusBadge status={a.status} />
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        {a.status === "Scheduled" && (
                          <button type="button" onClick={() => updateStatus(a.id, "Confirmed")} className={outlineBtn}>
                            Confirm
                          </button>
                        )}
                        {(a.status === "Scheduled" || a.status === "Confirmed") && (
                          <button type="button" onClick={() => updateStatus(a.id, "Cancelled")} className={outlineBtn}>
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}