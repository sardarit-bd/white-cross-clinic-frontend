"use client";

import { useState } from "react";
import {
  CalendarCheck,
  Clock,
  CheckCircle2,
  Pill,
  Repeat,
  Stethoscope,
  FlaskConical,
  Upload,
  Share2,
  BellRing,
  ListChecks,
} from "lucide-react";
import QuickActionModal, { actionForms } from "./QuickActionModal";
import { consultationSummary } from "./doctorDemoData";
import { useDoctorQueue } from "@/hooks/useDoctorQueue";

const card = "rounded-2xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";

const quickActions = [
  { key: "consultation", title: "Start Consultation", icon: Stethoscope },
  { key: "prescription", title: "Issue Prescription", icon: Pill },
  { key: "test", title: "Order Test", icon: FlaskConical },
  { key: "notes", title: "Upload Clinical Notes", icon: Upload },
  { key: "referral", title: "Refer Patient", icon: Share2 },
];

const comingSoon = [
  { title: "Patient Alerts", text: "Important results and warnings for your patients.", icon: BellRing },
  { title: "Clinical Tasks", text: "Your daily reviews, signatures and follow-up calls.", icon: ListChecks },
];

const queueStatusStyle = {
  waiting: "bg-yellow-100 text-yellow-800",
  "in-consultation": "bg-blue-100 text-blue-800",
  scheduled: "bg-gray-100 text-gray-800",
  consulted: "bg-green-100 text-green-800",
};

const queueStatusLabel = {
  waiting: "Waiting",
  "in-consultation": "In consultation",
  scheduled: "Scheduled",
  consulted: "Consulted",
};

const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function StatCard({ title, value, color, icon: Icon }) {
  return (
    <div className={`${card} p-4 transition-transform hover:-translate-y-0.5`}>
      <div
        className="mb-3 grid h-10 w-10 place-items-center rounded-xl"
        style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}
      >
        <Icon size={20} />
      </div>
      <p className="text-2xl font-extrabold text-[var(--textDark)]">{value}</p>
      <p className="text-xs text-[var(--textLight)]">{title}</p>
    </div>
  );
}

export default function DoctorDashboard() {
  const { queue, summary, isLoading, isError, updateStatus } = useDoctorQueue();
  const [activeAction, setActiveAction] = useState(null);
  const [toast, setToast] = useState("");

  const statValue = (value) => (isLoading || isError ? "-" : value);
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const showToast = (text) => {
    setToast(text);
    setTimeout(() => setToast(""), 3000);
  };

  const setQueueStatus = (id, status, onSuccess) =>
    updateStatus.mutate(
      { id, status },
      {
        onSuccess,
        onError: (error) =>
          showToast(error.response?.data?.message || "Could not update the appointment"),
      },
    );

  const handleActionSubmit = (values) => {
    const success = actionForms[activeAction].success;
    const row =
      activeAction === "consultation" &&
      queue.find((r) => r.patient === values.patient);
    setActiveAction(null);
    if (!row || row.status === "in-consultation") return showToast(success);
    setQueueStatus(row.id, "in-consultation", () => showToast(success));
  };

  return (
    <div className="space-y-6">
      <header className="rounded-2xl bg-gradient-to-r from-[var(--brandColor)] to-[var(--brandColorDark)] p-6 text-white shadow-[var(--shadowSoft)]">
        <p className="text-sm text-white/80">{today}</p>
        <h1 className="mt-1 text-2xl font-bold">Doctor Dashboard</h1>
        <p className="mt-1 text-sm text-white/80">
          Today's clinic and appointment queue at a glance
        </p>
      </header>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        <StatCard title="Appointments Today" value={statValue(summary.total)} color="var(--brandColor)" icon={CalendarCheck} />
        <StatCard title="Waiting Patients" value={statValue(summary.waiting)} color="#f59e0b" icon={Clock} />
        <StatCard title="Consulted" value={statValue(summary.consulted)} color="var(--brandAccent)" icon={CheckCircle2} />
        <StatCard title="Prescribed" value={consultationSummary.prescribed} color="var(--brandColorDark)" icon={Pill} />
        <StatCard title="Follow-Ups" value={consultationSummary.followUps} color="var(--brandRed)" icon={Repeat} />
      </section>

      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-semibold text-[var(--textDark)]">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {quickActions.map(({ key, title, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveAction(key)}
              className="group flex flex-col items-center gap-2 rounded-xl bg-[var(--bgLight)] px-3 py-4 text-center text-sm font-medium text-[var(--textDark)] transition-colors hover:bg-[var(--brandColorLight)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[var(--brandColor)] shadow-[var(--shadowSoft)] transition-colors group-hover:bg-[var(--brandColor)] group-hover:text-white">
                <Icon size={18} />
              </span>
              {title}
            </button>
          ))}
        </div>
      </section>

      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-semibold text-[var(--textDark)]">Today's Appointments Queue</h2>

        {(isLoading || isError || queue.length === 0) && (
          <p className="py-8 text-center text-sm text-[var(--textLight)]">
            {isLoading
              ? "Loading appointments…"
              : isError
                ? "Could not load appointments"
                : "No appointments today"}
          </p>
        )}

        <ul className="space-y-3">
          {queue.map((row) => (
            <li
              key={row.id}
              className="flex flex-col gap-3 rounded-xl border border-[var(--borderLight)] p-4 transition-colors hover:bg-[var(--brandColorLight)] sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--brandColorLight)] text-sm font-bold text-[var(--brandColor)]">
                  {getInitials(row.patient)}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium text-[var(--textDark)]">{row.patient}</p>
                  <p className="truncate text-xs text-[var(--textLight)]">
                    {row.time} · {row.type} · {row.reason}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${queueStatusStyle[row.status]}`}>
                  {queueStatusLabel[row.status]}
                </span>
                {row.status === "waiting" && (
                  <button
                    onClick={() => setQueueStatus(row.id, "in-consultation")}
                    disabled={updateStatus.isPending}
                    className="rounded-lg bg-[var(--brandColor)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--brandColorDark)] disabled:opacity-50"
                  >
                    Start
                  </button>
                )}
                {row.status === "in-consultation" && (
                  <button
                    onClick={() => setQueueStatus(row.id, "consulted")}
                    disabled={updateStatus.isPending}
                    className="rounded-lg bg-[var(--brandAccent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--btnAccentHover)] disabled:opacity-50"
                  >
                    Complete
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {comingSoon.map(({ title, text, icon: Icon }) => (
          <section key={title} className={`${card} flex flex-col items-center p-8 text-center`}>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--brandColorLight)] text-[var(--brandColor)]">
              <Icon size={22} />
            </span>
            <h2 className="mt-3 font-semibold text-[var(--textDark)]">{title}</h2>
            <p className="mt-1 text-sm text-[var(--textLight)]">{text}</p>
            <span className="mt-3 rounded-full bg-[var(--bgLight)] px-3 py-1 text-xs font-medium text-[var(--textLight)]">
              Coming soon
            </span>
          </section>
        ))}
      </div>

      {activeAction && (
        <QuickActionModal
          key={activeAction}
          actionKey={activeAction}
          patients={queue.map((row) => row.patient)}
          onClose={() => setActiveAction(null)}
          onSubmit={handleActionSubmit}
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