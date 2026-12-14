"use client";

import Link from "next/link";
import {
  HeartPulse,
  Pill,
  AlertTriangle,
  Users,
  Bandage,
  ClipboardList,
  Activity,
  Siren,
} from "lucide-react";

const stats = [
  {
    title: "Assigned Patients",
    value: 42,
    color: "var(--brandColor)",
    icon: Users,
  },
  {
    title: "Pending Observations",
    value: 14,
    color: "var(--brandAccent)",
    icon: HeartPulse,
  },
  {
    title: "Medications",
    value: 9,
    color: "var(--brandColorDark)",
    icon: Pill,
  },
  { title: "Wound Care", value: 5, color: "#f59e0b", icon: Bandage },
  { title: "Alerts", value: 3, color: "var(--brandRed)", icon: AlertTriangle },
];

const quickActions = [
  {
    title: "Record Observations",
    href: "/dashboard/nurse/vitals",
    icon: HeartPulse,
  },
  { title: "Update Vitals", href: "/dashboard/nurse/vitals", icon: Activity },
  {
    title: "Medication Tasks",
    href: "/dashboard/nurse/medications",
    icon: Pill,
  },
  {
    title: "Care Plans",
    href: "/dashboard/nurse/care-plans",
    icon: ClipboardList,
  },
  { title: "Escalate Concern", href: "/dashboard/nurse/messages", icon: Siren },
];

const monitoringBoard = [
  {
    id: 1,
    patient: "Mohamed Ali",
    bed: "A-01",
    hr: 78,
    bp: "120/80",
    temp: "36.8",
    spo2: 98,
    status: "stable",
  },
  {
    id: 2,
    patient: "Sarah Khan",
    bed: "A-04",
    hr: 96,
    bp: "135/88",
    temp: "37.9",
    spo2: 95,
    status: "watch",
  },
  {
    id: 3,
    patient: "John Carter",
    bed: "B-02",
    hr: 112,
    bp: "150/95",
    temp: "38.6",
    spo2: 91,
    status: "critical",
  },
  {
    id: 4,
    patient: "Emily Brown",
    bed: "B-05",
    hr: 72,
    bp: "118/76",
    temp: "36.6",
    spo2: 99,
    status: "stable",
  },
  {
    id: 5,
    patient: "Ahmed Hassan",
    bed: "C-03",
    hr: 88,
    bp: "128/84",
    temp: "37.2",
    spo2: 97,
    status: "watch",
  },
];

const medicationTasks = [
  {
    id: 1,
    time: "09:00 AM",
    patient: "Mohamed Ali",
    drug: "Amoxicillin",
    dose: "500 mg",
    status: "given",
  },
  {
    id: 2,
    time: "10:30 AM",
    patient: "Sarah Khan",
    drug: "Paracetamol",
    dose: "1 g",
    status: "due",
  },
  {
    id: 3,
    time: "11:00 AM",
    patient: "John Carter",
    drug: "Insulin",
    dose: "10 units",
    status: "due",
  },
  {
    id: 4,
    time: "12:00 PM",
    patient: "Emily Brown",
    drug: "Ibuprofen",
    dose: "400 mg",
    status: "upcoming",
  },
  {
    id: 5,
    time: "01:30 PM",
    patient: "Ahmed Hassan",
    drug: "Metformin",
    dose: "850 mg",
    status: "upcoming",
  },
];

const alerts = [
  {
    id: 1,
    level: "critical",
    message: "John Carter (B-02): SpO2 below 92%",
    time: "5 min ago",
  },
  {
    id: 2,
    level: "warning",
    message: "Sarah Khan (A-04): Temperature rising",
    time: "20 min ago",
  },
  {
    id: 3,
    level: "info",
    message: "Ahmed Hassan (C-03): Observation overdue",
    time: "1 hr ago",
  },
];

const patientStatusStyle = {
  stable: "bg-green-100 text-green-800 border-green-200",
  watch: "bg-yellow-100 text-yellow-800 border-yellow-200",
  critical: "bg-red-100 text-red-800 border-red-200",
};

const medicationStatusStyle = {
  given: "bg-green-100 text-green-800 border-green-200",
  due: "bg-yellow-100 text-yellow-800 border-yellow-200",
  upcoming: "bg-blue-100 text-blue-800 border-blue-200",
};

const alertStyle = {
  critical: "border-l-4 border-[var(--brandRed)] bg-red-50",
  warning: "border-l-4 border-yellow-400 bg-yellow-50",
  info: "border-l-4 border-[var(--brandColor)] bg-[var(--brandColorLight)]",
};

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const card =
  "rounded-xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";

export default function NurseDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--textDark)]">
            Nurse Dashboard
          </h1>
          <p className="text-sm text-[var(--textLight)]">
            Ward overview, patient monitoring and medication tasks
          </p>
        </div>
        <Link
          href="/dashboard/nurse/vitals"
          className="rounded-lg bg-[var(--brandAccent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--btnAccentHover)]"
        >
          + Record observation
        </Link>
      </div>

      {/* Ward Overview */}
      <section>
        <h2 className="mb-3 font-semibold text-[var(--textDark)]">
          Ward Overview
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="flex items-center gap-4 rounded-2xl border border-[var(--borderSoft)] bg-white p-4 shadow-[var(--shadowSoft)]"
              >
                <div
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                  style={{ background: stat.color }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs text-[var(--textLight)]">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-extrabold text-[var(--textDark)]">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Key Functions */}
      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-semibold text-[var(--textDark)]">
          Key Functions
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                href={action.href}
                className="flex flex-col items-center gap-2 rounded-xl border border-[var(--borderLight)] px-3 py-4 text-center text-sm font-medium transition-colors hover:bg-[var(--brandColorLight)] hover:text-[var(--brandColor)]"
              >
                <Icon size={20} />
                <span>{action.title}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Monitoring Board (left) + Alerts and MAR (right) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className={`${card} p-5 xl:col-span-2`}>
          <h2 className="mb-4 font-semibold text-[var(--textDark)]">
            Patient Monitoring Board
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                  <th className="py-2 pr-3 font-medium">Patient</th>
                  <th className="py-2 pr-3 font-medium">Bed</th>
                  <th className="py-2 pr-3 font-medium">HR</th>
                  <th className="py-2 pr-3 font-medium">BP</th>
                  <th className="py-2 pr-3 font-medium">Temp</th>
                  <th className="py-2 pr-3 font-medium">SpO2</th>
                  <th className="py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {monitoringBoard.map((row) => (
                  <tr
                    key={row.id}
                    className={`border-b border-[var(--borderLight)] transition-colors hover:bg-[var(--brandColorLight)] ${
                      row.status === "critical" ? "bg-red-50" : ""
                    }`}
                  >
                    <td className="py-3 pr-3 font-medium text-[var(--textDark)]">
                      {row.patient}
                    </td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">
                      {row.bed}
                    </td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">
                      {row.hr}
                    </td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">
                      {row.bp}
                    </td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">
                      {row.temp}°C
                    </td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">
                      {row.spo2}%
                    </td>
                    <td className="py-3">
                      <span
                        className={`rounded-full border px-2 py-1 text-xs font-medium ${patientStatusStyle[row.status]}`}
                      >
                        {capitalize(row.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-6">
          <section className={`${card} p-5`}>
            <h2 className="mb-4 font-semibold text-[var(--textDark)]">
              Alerts
            </h2>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`rounded-lg p-3 ${alertStyle[alert.level]}`}
                >
                  <p className="text-sm font-medium text-[var(--textDark)]">
                    {alert.message}
                  </p>
                  <p className="mt-1 text-xs text-[var(--textLight)]">
                    {alert.time}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className={`${card} p-5`}>
            <h2 className="mb-4 font-semibold text-[var(--textDark)]">
              Medication Administration Record (MAR)
            </h2>
            <div className="space-y-3">
              {medicationTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-[var(--borderLight)] p-3 transition-colors hover:bg-[var(--brandColorLight)] sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-medium text-[var(--textDark)]">
                      {task.drug}{" "}
                      <span className="font-normal text-[var(--textLight)]">
                        ({task.dose})
                      </span>
                    </p>
                    <p className="text-sm text-[var(--textLight)]">
                      {task.patient} · {task.time}
                    </p>
                  </div>
                  <span
                    className={`self-start rounded-full border px-2 py-1 text-xs font-medium sm:self-auto ${medicationStatusStyle[task.status]}`}
                  >
                    {capitalize(task.status)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
