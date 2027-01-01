"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { card, inputClass, primaryBtn, outlineBtn, StatusBadge, PageHeader, Field } from "@/components/modules/dashboard/receptionist/ReceptionUI";
import { services, timeSlots, getDayLabel } from "@/components/modules/dashboard/receptionist/receptionistDemoData";
import { useDoctors, useFrontDeskAppointments, usePatientSearch, todayKey } from "@/hooks/useReception";

const filters = ["All", "Scheduled", "Checked In", "Cancelled"];
const dayOptions = [0, 1, 2, 3, 4, 5, 6];
const DAY_MS = 24 * 60 * 60 * 1000;

const emptyForm = { patientId: "", doctorId: "", service: services[0].name, day: 0, time: timeSlots[0] };

const statusLabels = {
  scheduled: "Scheduled",
  waiting: "Checked In",
  in_consultation: "With Doctor",
  consulted: "Completed",
  cancelled: "Cancelled",
};

const to24 = (slot) => {
  const [clock, half] = slot.split(" ");
  const [hour, minute] = clock.split(":");
  const h = (Number(hour) % 12) + (half === "PM" ? 12 : 0);
  return String(h).padStart(2, "0") + ":" + minute;
};

const formatTime = (time) =>
  new Date("1970-01-01T" + time).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

const dateFor = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toLocaleDateString("en-CA");
};

export default function ReceptionBookingsPage() {
  const [form, setForm] = useState(emptyForm);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const { data: patients = [] } = usePatientSearch(search);
  const { data: doctors = [] } = useDoctors();
  const { items, book, updateStatus: changeStatus } = useFrontDeskAppointments();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.doctorId) {
      toast.error("Select a patient and a doctor");
      return;
    }
    book(
      {
        patientId: form.patientId,
        doctorId: form.doctorId,
        date: dateFor(Number(form.day)),
        time: to24(form.time),
        reason: form.service,
      },
      {
        onSuccess: () => {
          setForm(emptyForm);
          toast.success("Appointment booked");
        },
      },
    );
  };

  const updateStatus = (id, status) => changeStatus({ id, status });

  const visible = items
    .map((a) => ({
      id: a.id,
      patient: a.patient.firstName + " " + a.patient.lastName,
      doctor: a.doctorName,
      service: a.reason || "-",
      day: Math.round((new Date(a.date) - new Date(todayKey())) / DAY_MS),
      time: formatTime(a.time),
      status: statusLabels[a.status],
    }))
    .filter((a) => filter === "All" || a.status === filter);

  return (
    <div className="space-y-6">
      <PageHeader title="Bookings" subtitle="Book, confirm and cancel appointments" />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <form onSubmit={handleSubmit} className={`${card} space-y-3 p-5`}>
          <h2 className="font-semibold text-[var(--textDark)]">New Appointment</h2>
          <Field label="Patient *">
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setForm({ ...form, patientId: "" });
              }}
              placeholder="Search name, phone or email"
              className={inputClass}
            />
            <select
              value={form.patientId}
              onChange={(e) => setForm({ ...form, patientId: e.target.value })}
              className={inputClass + " mt-2"}
            >
              <option value="">Select patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>{p.firstName} {p.lastName} ({p.email})</option>
              ))}
            </select>
          </Field>
          <Field label="Doctor">
            <select value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} className={inputClass}>
              <option value="">Select doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>{d.firstName} {d.lastName}</option>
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
                          <button type="button" onClick={() => updateStatus(a.id, "cancelled")} className={outlineBtn}>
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