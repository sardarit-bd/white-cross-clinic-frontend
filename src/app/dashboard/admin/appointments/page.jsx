"use client";

import { useState } from "react";
import {
  Calendar,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  Clock,
  MapPin,
  Search,
  Video,
  Phone,
  X,
  ClipboardList,
} from "lucide-react";
import { useDoctorAppointment } from "@/hooks/useDoctorAppointment";
import dayjs from "dayjs";

const statusFilters = ["All", "Confirmed", "Pending"];

const card =
  "rounded-xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";

export default function MyAppointments() {
  // const { data: appointment } = useDoctorAppointmentByPatient()
  const { deleteAppointment, allDoctorAppointment: appointment } =
    useDoctorAppointment();
  const [filterDate, setFilterDate] = useState("");
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const appointments = appointment?.map((app) => {
    return {
      id: app?._id,
      patientName: app?.name,
      doctorName: app?.doctor?.name,
      specialty: app?.category?.name,
      day: app?.day,
      from: app?.from,
      to: app?.to,
      type: app?.type || "In Place",
      status: "Pending",
      location:
        "Meanwhile Garden Medical Centre Westbourne Park 5 Elkstone Rd, London",
      notes: app?.note,
      date: app?.date,
      confirmed: app?.confirmed,
    };
  });

  // Filter appointments based on date, status and search
  const dateFiltered = filterDate
    ? appointments?.filter(
        (app) =>
          app.date &&
          new Date(app.date).toISOString().split("T")[0] === filterDate,
      )
    : appointments;

  const filteredAppointments = (dateFiltered || []).filter((app) => {
    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Confirmed" ? app.confirmed : !app.confirmed);
    const query = searchText.trim().toLowerCase();
    const matchesSearch =
      !query ||
      `${app.patientName || ""} ${app.doctorName || ""} ${app.specialty || ""}`
        .toLowerCase()
        .includes(query);
    return matchesStatus && matchesSearch;
  });

  // Summary numbers (based on all appointments, not the current filter)
  const totalCount = appointments?.length || 0;
  const confirmedCount = appointments?.filter((a) => a.confirmed).length || 0;
  const pendingCount = totalCount - confirmedCount;
  const todayCount =
    appointments?.filter((a) => a.date && dayjs(a.date).isSame(dayjs(), "day"))
      .length || 0;

  const summary = [
    {
      title: "Total Appointments",
      value: totalCount,
      color: "var(--brandColor)",
      icon: CalendarDays,
    },
    {
      title: "Confirmed",
      value: confirmedCount,
      color: "var(--brandAccent)",
      icon: CalendarCheck,
    },
    {
      title: "Pending",
      value: pendingCount,
      color: "#f59e0b",
      icon: CalendarClock,
    },
    {
      title: "Today",
      value: todayCount,
      color: "var(--brandColorDark)",
      icon: Calendar,
    },
  ];

  const hasActiveFilters = filterDate || searchText || statusFilter !== "All";

  const clearFilters = () => {
    setFilterDate("");
    setSearchText("");
    setStatusFilter("All");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "completed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "Video Call":
        return <Video size={16} className="text-blue-600" />;
      case "Phone Call":
        return <Phone size={16} className="text-green-600" />;
      default:
        return <MapPin size={16} className="text-(--brandColor)" />;
    }
  };

  const cancelAppointment = async (id) => {
    const res = await deleteAppointment.mutateAsync(id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-(--textDark)">
          All Appointments
        </h1>
        <p className="text-sm text-(--textLight)">
          Manage and track all medical appointments
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border border-(--borderSoft) bg-white p-4 shadow-(--shadowSoft)"
            >
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                style={{ background: item.color }}
              >
                <Icon size={20} />
              </div>
              <div>
                <p className="text-xs text-(--textLight)">{item.title}</p>
                <p className="text-2xl font-extrabold text-(--textDark)">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Toolbar: search + status + date */}
      <section className={`${card} p-4`}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-(--textMuted)"
            />
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search patient, doctor or specialty…"
              className="w-full rounded-lg border border-(--borderLight) bg-(--bgLight) py-2 pl-9 pr-3 text-sm outline-none focus:border-(--brandColor)"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {statusFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStatusFilter(f)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    statusFilter === f
                      ? "border-(--brandColor) bg-(--brandColor) text-white"
                      : "border-(--borderLight) text-(--textMedium) hover:bg-(--brandColorLight)"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="rounded-lg border border-(--borderLight) bg-(--bgLight) px-3 py-2 text-sm outline-none focus:border-(--brandColor)"
            />

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-1 rounded-lg border border-[var(--borderLight)] px-3 py-2 text-xs font-medium text-[var(--textMedium)] transition-colors hover:border-[var(--brandRed)] hover:text-[var(--brandRed)]"
              >
                <X size={14} />
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Appointments table */}
      <section className={`${card} p-5`}>
        {filteredAppointments.length === 0 ? (
          <div className="py-12 text-center">
            <Calendar
              className="mx-auto mb-4 text-[var(--textMuted)]"
              size={48}
            />
            <h3 className="mb-1 text-lg font-semibold text-[var(--textDark)]">
              No appointments found
            </h3>
            <p className="text-sm text-[var(--textLight)]">
              {hasActiveFilters
                ? "Try changing or clearing your filters."
                : "New appointments will appear here."}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                    <th className="py-3 pr-4 font-medium">Patient</th>
                    <th className="py-3 pr-4 font-medium">Doctor</th>
                    <th className="py-3 pr-4 font-medium">Date &amp; Time</th>
                    <th className="py-3 pr-4 font-medium">Type</th>
                    <th className="py-3 pr-4 font-medium">Status</th>
                    <th className="py-3 font-medium">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((appointment) => (
                    <tr
                      key={appointment.id}
                      className="border-b border-[var(--borderLight)] align-top transition-colors last:border-0 hover:bg-[var(--brandColorLight)]"
                    >
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--brandColorLight)] text-sm font-semibold text-[var(--brandColor)]">
                            {(appointment.patientName || "?")
                              .charAt(0)
                              .toUpperCase()}
                          </div>
                          <p className="font-medium text-[var(--textDark)]">
                            {appointment.patientName}
                          </p>
                        </div>
                      </td>

                      <td className="py-4 pr-4">
                        <p className="font-medium text-[var(--textDark)]">
                          {appointment.doctorName}
                        </p>
                        <p className="text-xs text-[var(--textLight)]">
                          {appointment.specialty}
                        </p>
                      </td>

                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-1.5 text-[var(--textDark)]">
                          <Calendar
                            size={14}
                            className="text-[var(--textLight)]"
                          />
                          <span>
                            {appointment.day} -{" "}
                            {appointment?.date
                              ? dayjs(appointment?.date).format("YYYY-MM-DD")
                              : dayjs().format("YYYY-MM-DD")}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-[var(--textLight)]">
                          <Clock size={14} />
                          <span>
                            {appointment.from} - ({appointment.to})
                          </span>
                        </div>
                      </td>

                      <td className="py-4 pr-4">
                        <div
                          className="flex items-center gap-1.5 text-[var(--textMedium)]"
                          title={appointment.location}
                        >
                          {getTypeIcon(appointment.type)}
                          <span className="whitespace-nowrap">
                            {appointment.type}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 pr-4">
                        <span
                          className={`whitespace-nowrap rounded-full border px-2 py-1 text-xs font-medium ${getStatusColor(
                            appointment.confirmed ? "confirmed" : "pending",
                          )}`}
                        >
                          {appointment.confirmed ? "Confirmed" : "Pending"}
                        </span>
                      </td>

                      <td className="max-w-xs py-4">
                        {appointment.notes ? (
                          <p
                            className="line-clamp-2 text-[var(--textLight)]"
                            title={appointment.notes}
                          >
                            {appointment.notes}
                          </p>
                        ) : (
                          <span className="flex items-center gap-1 text-[var(--textMuted)]">
                            <ClipboardList size={14} />
                            No notes
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-[var(--textLight)]">
              Showing {filteredAppointments.length} of {totalCount} appointments
            </p>
          </>
        )}
      </section>
    </div>
  );
}
