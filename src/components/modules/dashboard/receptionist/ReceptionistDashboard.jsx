"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  UserPlus,
  CalendarPlus,
  CreditCard,
  Upload,
  ClipboardCheck,
  CalendarCheck,
  Receipt,
  PhoneCall,
  X,
} from "lucide-react";
import {
  card,
  inputClass,
  primaryBtn,
  outlineBtn,
  StatusBadge,
  PageHeader,
  StatCard,
  Field,
} from "./ReceptionUI";
import {
  initialAppointments,
  initialQueue,
  initialPayments,
  formatMoney,
} from "./receptionistDemoData";

const stats = [
  { title: "New Registrations", value: 12, color: "var(--brandColor)", icon: UserPlus },
  { title: "Appointments", value: 68, color: "var(--brandAccent)", icon: CalendarCheck },
  { title: "Check-Ins", value: 28, color: "var(--brandColorDark)", icon: ClipboardCheck },
  { title: "Billing", value: 11, color: "#f59e0b", icon: Receipt },
  { title: "Pending Calls", value: 8, color: "var(--brandRed)", icon: PhoneCall },
];

const quickActionClass =
  "flex flex-col items-center gap-2 rounded-xl border border-[var(--borderLight)] px-3 py-4 text-center text-sm font-medium transition-colors hover:bg-[var(--brandColorLight)] hover:text-[var(--brandColor)]";

export default function ReceptionistDashboard() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [queue, setQueue] = useState(initialQueue);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({ patient: "", type: "ID Document", files: [] });

  const days = useMemo(() => {
    const base = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      return {
        offset: i,
        weekday: d.toLocaleDateString("en-GB", { weekday: "short" }),
        date: d.getDate(),
      };
    });
  }, []);

  const dayAppointments = initialAppointments.filter((a) => a.day === selectedDay);

  const sendToDoctor = (id) =>
    setQueue((prev) => prev.map((q) => (q.id === id ? { ...q, status: "With Doctor" } : q)));

  const handleUpload = () => {
    if (!uploadForm.patient.trim() || uploadForm.files.length === 0) {
      toast.error("Enter a patient name and choose at least one file");
      return;
    }
    toast.success(`${uploadForm.files.length} document(s) uploaded for ${uploadForm.patient}`);
    setUploadForm({ patient: "", type: "ID Document", files: [] });
    setUploadOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reception Dashboard"
        subtitle="Front desk overview: registrations, bookings, check-ins and payments"
      >
        <Link href="/dashboard/receptionist/registration" className={primaryBtn}>
          + Register patient
        </Link>
      </PageHeader>

      {/* Today's Reception Activity */}
      <section>
        <h2 className="mb-3 font-semibold text-[var(--textDark)]">Today&apos;s Reception Activity</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {stats.map((s) => (
            <StatCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-semibold text-[var(--textDark)]">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <Link href="/dashboard/receptionist/registration" className={quickActionClass}>
            <UserPlus size={20} />
            <span>Register Patient</span>
          </Link>
          <Link href="/dashboard/receptionist/bookings" className={quickActionClass}>
            <CalendarPlus size={20} />
            <span>Book Appointment</span>
          </Link>
          <Link href="/dashboard/receptionist/payments" className={quickActionClass}>
            <CreditCard size={20} />
            <span>Process Payment</span>
          </Link>
          <button type="button" onClick={() => setUploadOpen(true)} className={quickActionClass}>
            <Upload size={20} />
            <span>Upload Documents</span>
          </button>
          <Link href="/dashboard/receptionist/check-in" className={quickActionClass}>
            <ClipboardCheck size={20} />
            <span>Check-In Patient</span>
          </Link>
        </div>
      </section>

      {/* Calendar (left) + Waiting Room (right) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className={`${card} p-5 xl:col-span-2`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-[var(--textDark)]">Appointment Calendar</h2>
            <Link
              href="/dashboard/receptionist/bookings"
              className="text-sm font-medium text-[var(--brandColor)] hover:underline"
            >
              Manage bookings
            </Link>
          </div>

          <div className="mb-4 grid grid-cols-7 gap-2">
            {days.map((d) => {
              const count = initialAppointments.filter((a) => a.day === d.offset).length;
              const active = selectedDay === d.offset;
              return (
                <button
                  key={d.offset}
                  type="button"
                  onClick={() => setSelectedDay(d.offset)}
                  className={`flex flex-col items-center rounded-xl border px-1 py-2 text-xs transition-colors ${
                    active
                      ? "border-[var(--brandColor)] bg-[var(--brandColor)] text-white"
                      : "border-[var(--borderLight)] text-[var(--textMedium)] hover:bg-[var(--brandColorLight)]"
                  }`}
                >
                  <span>{d.weekday}</span>
                  <span className="text-base font-bold">{d.date}</span>
                  <span className={active ? "text-white/90" : "text-[var(--textLight)]"}>
                    {count} appt
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {dayAppointments.length === 0 && (
              <p className="py-6 text-center text-sm text-[var(--textLight)]">
                No appointments on this day.
              </p>
            )}
            {dayAppointments.map((a) => (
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
                <span className="self-start sm:self-auto">
                  <StatusBadge status={a.status} />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className={`${card} p-5`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-[var(--textDark)]">Waiting Room Queue</h2>
            <Link
              href="/dashboard/receptionist/check-in"
              className="text-sm font-medium text-[var(--brandColor)] hover:underline"
            >
              Check-in
            </Link>
          </div>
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
                {q.status === "Waiting" && (
                  <button type="button" onClick={() => sendToDoctor(q.id)} className={`${outlineBtn} mt-3`}>
                    Send to doctor
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Payments */}
      <section className={`${card} p-5`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-[var(--textDark)]">Recent Payments</h2>
          <Link
            href="/dashboard/receptionist/payments"
            className="text-sm font-medium text-[var(--brandColor)] hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                <th className="py-2 pr-3 font-medium">Patient</th>
                <th className="py-2 pr-3 font-medium">Service</th>
                <th className="py-2 pr-3 font-medium">Method</th>
                <th className="py-2 pr-3 font-medium">Amount</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {initialPayments.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-[var(--borderLight)] transition-colors last:border-0 hover:bg-[var(--brandColorLight)]"
                >
                  <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{p.patient}</td>
                  <td className="py-3 pr-3 text-[var(--textLight)]">{p.service}</td>
                  <td className="py-3 pr-3 text-[var(--textLight)]">{p.method}</td>
                  <td className="py-3 pr-3 text-[var(--textDark)]">{formatMoney(p.amount)}</td>
                  <td className="py-3">
                    <StatusBadge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Upload Documents modal (demo: files are not sent anywhere) */}
      {uploadOpen && (
        <div className="animate-fadeIn fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className={`${card} animate-slideUp w-full max-w-md p-5`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-[var(--textDark)]">Upload Documents</h2>
              <button type="button" onClick={() => setUploadOpen(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3">
              <Field label="Patient name">
                <input
                  className={inputClass}
                  value={uploadForm.patient}
                  onChange={(e) => setUploadForm({ ...uploadForm, patient: e.target.value })}
                  placeholder="e.g. Sarah Johnson"
                />
              </Field>
              <Field label="Document type">
                <select
                  className={inputClass}
                  value={uploadForm.type}
                  onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value })}
                >
                  <option>ID Document</option>
                  <option>Insurance Card</option>
                  <option>Referral Letter</option>
                  <option>Consent Form</option>
                </select>
              </Field>
              <Field label="Files">
                <input
                  type="file"
                  multiple
                  className={inputClass}
                  onChange={(e) => setUploadForm({ ...uploadForm, files: Array.from(e.target.files || []) })}
                />
              </Field>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setUploadOpen(false)} className={outlineBtn}>
                Cancel
              </button>
              <button type="button" onClick={handleUpload} className={primaryBtn}>
                Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}