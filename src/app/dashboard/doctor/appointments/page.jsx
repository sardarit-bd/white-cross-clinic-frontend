"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import { Calendar, Clock, MapPin, User, Video, Phone, Trash2 } from "lucide-react";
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

function AppointmentsView({ appointments, onCancel }) {
  const [filterDate, setFilterDate] = useState("");

  // Filter appointments based on selected date
  const filteredAppointments = filterDate
    ? appointments?.filter(
        (app) => app.date && new Date(app.date).toISOString().split("T")[0] === filterDate
      )
    : appointments;

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'confirmed': return 'Confirmed';
      case 'pending': return 'Pending';
      case 'completed': return 'Completed';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Video Call': return <Video size={16} className="text-blue-600" />;
      case 'Phone Call': return <Phone size={16} className="text-green-600" />;
      default: return <MapPin size={16} className="text-[var(--brandColor)]" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--textDark)]">My Appointments</h1>
        <p className="text-sm text-[var(--textLight)]">
          Manage and track your medical appointments
        </p>
      </div>

      {/* Date Filter */}
      <input
        type="date"
        value={filterDate}
        onChange={(e) => setFilterDate(e.target.value)}
        className="w-full rounded-xl border border-[var(--borderLight)] bg-white px-4 py-3 outline-none transition-all focus:border-[var(--brandColor)]"
      />

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments?.length === 0 ? (
          <div className="rounded-xl border border-[var(--borderSoft)] bg-white p-12 text-center shadow-[var(--shadowSoft)]">
            <Calendar className="mx-auto mb-4 text-[var(--textMuted)]" size={48} />
            <h3 className="mb-2 text-lg font-semibold text-[var(--textDark)]">
              No appointments found
            </h3>
          </div>
        ) : (
          filteredAppointments?.map((appointment) => (
            <div
              key={appointment.id}
              className="rounded-xl border border-[var(--borderSoft)] bg-white p-5 shadow-[var(--shadowSoft)] transition-shadow hover:shadow-[var(--shadowHover)]"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                {/* Left Section - Patient Info */}
                <div className="flex flex-1 items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brandColorLight)]">
                    <User className="text-[var(--brandColor)]" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold text-[var(--textDark)]">
                        {appointment.patientName}
                      </h3>
                      <span className={`rounded-full border px-2 py-1 text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {getStatusText(appointment.status)}
                      </span>
                    </div>
                    <p className="mb-2 text-[var(--textLight)]">{appointment.specialty}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--textLight)]">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>
                          {appointment.day} - {appointment?.date ? dayjs(appointment?.date).format("YYYY-MM-DD") : dayjs().format("YYYY-MM-DD")}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{appointment.from} - ({appointment.to})</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {getTypeIcon(appointment.type)}
                        <span>{appointment.type}</span>
                      </div>
                    </div>
                    {appointment.location && (
                      <div className="mt-2 flex items-center gap-1 text-sm text-[var(--textLight)]">
                        <MapPin size={14} />
                        <span>{appointment.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Section - Actions */}
                <div className="flex items-center gap-3">
                  {onCancel && (appointment.status === 'confirmed' || appointment.status === 'pending') && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => onCancel(appointment.id)}
                        className="p-2 text-[var(--textLight)] transition-colors hover:text-red-600"
                        title="Cancel"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}

                  {appointment.status === 'completed' && (
                    <button className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-green-700 transition-colors hover:bg-green-200">
                      Confirmed
                    </button>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="mt-4 border-t border-[var(--borderLight)] pt-4">
                <p className="text-sm text-[var(--textLight)]">
                  <span className="font-medium text-[var(--textDark)]">Additional Notes:</span> {appointment.notes}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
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

// Real mode: original API mapping, unchanged
function ApiAppointments() {
  const { data: appointment } = useDoctorAppointmentByDoctor();

  const appointments = appointment?.map((app) => {
    return {
      id: app?._id,
      patientName: app?.name,
      specialty: app?.category?.name,
      day: app?.day,
      from: app?.from,
      to: app?.to,
      type: app?.type || "In Place",
      status: "Pending",
      location: "Meanwhile Garden Medical Centre Westbourne Park 5 Elkstone Rd, London",
      notes: app?.note,
      date: app?.date,
    };
  });

  return <AppointmentsView appointments={appointments} />;
}

export default function MyAppointments() {
  return DEMO_MODE ? <DemoAppointments /> : <ApiAppointments />;
}