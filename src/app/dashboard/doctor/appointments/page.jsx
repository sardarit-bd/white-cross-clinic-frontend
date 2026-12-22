"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import { Calendar, Clock, MapPin, Video, Phone, Trash2 } from "lucide-react";
import { useDoctorAppointmentList } from "@/hooks/useDoctorQueue";
import DatePicker from "@/components/shared/DatePicker";
import { useDoctorAppointmentByDoctor } from "@/hooks/useDoctorAppointment";
import { DEMO_MODE } from "@/lib/demoAuth";

// Sample data, used only when DEMO_MODE is on (no backend)
const demoAppointments = [
  { id: "d1", patientName: "Sarah Johnson", specialty: "General Practice", day: "Tuesday", from: "09:00 AM", to: "09:30 AM", type: "In Place", status: "confirmed", location: "White Cross Clinic, London", notes: "Follow-up on blood pressure readings.", date: "2026-12-01" },
  { id: "d2", patientName: "David Lee", specialty: "General Practice", day: "Tuesday", from: "10:00 AM", to: "10:30 AM", type: "Video Call", status: "pending", location: "", notes: "Review of recent blood test results.", date: "2026-12-01" },
  { id: "d3", patientName: "Maria Gomez", specialty: "General Practice", day: "Wednesday", from: "11:15 AM", to: "11:45 AM", type: "Phone Call", status: "confirmed", location: "", notes: "Repeat prescription discussion.", date: "2026-12-02" },
  { id: "d4", patientName: "James Wilson", specialty: "Orthopedics", day: "Thursday", from: "02:00 PM", to: "02:30 PM", type: "In Place", status: "pending", location: "White Cross Clinic, London", notes: "First consultation, knee pain for two weeks.", date: "2026-12-03" },
  { id: "d5", patientName: "Aisha Rahman", specialty: "General Practice", day: "Friday", from: "09:30 AM", to: "10:00 AM", type: "Video Call", status: "confirmed", location: "", notes: "Post-operative check-in.", date: "2026-12-04" },
  { id: "d6", patientName: "Tom Baker", specialty: "General Practice", day: "Wednesday", from: "03:00 PM", to: "03:30 PM", type: "In Place", status: "cancelled", location: "White Cross Clinic, London", notes: "Cancelled by patient.", date: "2026-12-02" },
];

const STATUS = {
  scheduled: { label: "Scheduled", group: "upcoming", style: "bg-gray-100 text-gray-800" },
  waiting: { label: "Waiting", group: "upcoming", style: "bg-yellow-100 text-yellow-800" },
  in_consultation: { label: "In consultation", group: "upcoming", style: "bg-blue-100 text-blue-800" },
  consulted: { label: "Consulted", group: "completed", style: "bg-green-100 text-green-800" },
  confirmed: { label: "Confirmed", group: "upcoming", style: "bg-green-100 text-green-800" },
  pending: { label: "Pending", group: "upcoming", style: "bg-yellow-100 text-yellow-800" },
  completed: { label: "Completed", group: "completed", style: "bg-blue-100 text-blue-800" },
  cancelled: { label: "Cancelled", group: "cancelled", style: "bg-red-100 text-red-800" },
};

const CANCELLABLE = ["scheduled", "waiting", "confirmed", "pending"];

const TABS = [
  { key: "all", label: "All" },
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

const TYPE_ICONS = { "Video Call": Video, "Phone Call": Phone };

const getInitials = (name) =>
  name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();

function AppointmentsView({ appointments, onCancel, isLoading, isError }) {
  const [filterDate, setFilterDate] = useState("");
  const [tab, setTab] = useState("all");

  const byDate = filterDate
    ? appointments.filter((a) => a.date === filterDate)
    : appointments;
  const inTab = (key) =>
    key === "all" ? byDate : byDate.filter((a) => STATUS[a.status]?.group === key);
  const visible = inTab(tab);

  const emptyText = isLoading
    ? "Loading appointments…"
    : isError
      ? "Could not load appointments"
      : "No appointments found";

  return (
    <div className="space-y-6">
      <header className="rounded-2xl bg-gradient-to-r from-[var(--brandColor)] to-[var(--brandColorDark)] p-6 text-white shadow-[var(--shadowSoft)]">
        <h1 className="text-2xl font-bold">My Appointments</h1>
        <p className="mt-1 text-sm text-white/80">
          Manage and track your medical appointments
        </p>
      </header>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              aria-pressed={tab === key}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tab === key
                  ? "bg-[var(--brandColor)] text-white"
                  : "bg-white text-[var(--textLight)] hover:bg-[var(--brandColorLight)]"
              }`}
            >
              {label} ({inTab(key).length})
            </button>
          ))}
        </div>

        <DatePicker
          value={filterDate}
          onChange={setFilterDate}
          placeholder="Filter by date"
        />
      </div>

      {isLoading || isError || visible.length === 0 ? (
        <div className="rounded-2xl border border-[var(--borderSoft)] bg-white p-12 text-center shadow-[var(--shadowSoft)]">
          <Calendar className="mx-auto mb-4 text-[var(--textMuted)]" size={40} />
          <p className="font-medium text-[var(--textDark)]">{emptyText}</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {visible.map((appointment) => {
            const status = STATUS[appointment.status];
            const TypeIcon = TYPE_ICONS[appointment.type] || MapPin;

            return (
              <li
                key={appointment.id}
                className="rounded-2xl border border-[var(--borderSoft)] bg-white p-5 shadow-[var(--shadowSoft)] transition-shadow hover:shadow-[var(--shadowHover)]"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--brandColorLight)] font-bold text-[var(--brandColor)]">
                    {getInitials(appointment.patientName)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-[var(--textDark)]">
                      {appointment.patientName}
                    </h3>
                    {appointment.specialty && (
                      <p className="text-sm text-[var(--textLight)]">{appointment.specialty}</p>
                    )}
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${status?.style}`}>
                    {status?.label ?? appointment.status}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-xs text-[var(--textDark)]">
                  <span className="flex items-center gap-1 rounded-lg bg-[var(--bgLight)] px-3 py-1.5">
                    <Calendar size={14} />
                    {appointment.day}, {dayjs(appointment.date).format("D MMM YYYY")}
                  </span>
                  <span className="flex items-center gap-1 rounded-lg bg-[var(--bgLight)] px-3 py-1.5">
                    <Clock size={14} />
                    {appointment.from}
                    {appointment.to && ` - ${appointment.to}`}
                  </span>
                  <span className="flex items-center gap-1 rounded-lg bg-[var(--bgLight)] px-3 py-1.5">
                    <TypeIcon size={14} />
                    {appointment.type}
                  </span>
                </div>

                {appointment.location && (
                  <p className="mt-3 flex items-start gap-1 text-xs text-[var(--textLight)]">
                    <MapPin size={14} className="shrink-0" />
                    {appointment.location}
                  </p>
                )}

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--borderLight)] pt-3">
                  <p className="text-sm text-[var(--textLight)]">
                    <span className="font-medium text-[var(--textDark)]">Notes:</span>{" "}
                    {appointment.notes || "-"}
                  </p>
                  {CANCELLABLE.includes(appointment.status) && (
                    <button
                      onClick={() => onCancel(appointment.id)}
                      className="flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={14} /> Cancel
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

// Demo mode: sample data, no API call
function DemoAppointments() {
  const [appointments, setAppointments] = useState(demoAppointments);

  const cancelAppointment = (id) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "cancelled" } : a))
    );
    toast.success("Demo: appointment cancelled");
  };

  return <AppointmentsView appointments={appointments} onCancel={cancelAppointment} />;
}

function ApiAppointments() {
  const { appointments, isLoading, isError, cancelAppointment } = useDoctorAppointmentList();

  const handleCancel = (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    cancelAppointment.mutate(id, {
      onSuccess: () => toast.success("Appointment cancelled"),
      onError: (error) =>
        toast.error(error.response?.data?.message || "Could not cancel the appointment"),
    });
  };

  return (
    <AppointmentsView
      appointments={appointments}
      onCancel={handleCancel}
      isLoading={isLoading}
      isError={isError}
    />
  );
}

export default function MyAppointments() {
  return DEMO_MODE ? <DemoAppointments /> : <ApiAppointments />;
}