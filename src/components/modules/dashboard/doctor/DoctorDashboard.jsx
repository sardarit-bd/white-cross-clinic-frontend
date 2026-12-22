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
  Send,
} from "lucide-react";
import QuickActionModal, { actionForms } from "./QuickActionModal";
import {
  consultationSummary,
  patientAlerts,
  clinicalTasks,
  staffContacts,
  initialStaffMessages,
} from "./doctorDemoData";
import { useDoctorQueue } from "@/hooks/useDoctorQueue";

const card = "rounded-xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";

const quickActions = [
  { key: "consultation", title: "Start Consultation", icon: Stethoscope },
  { key: "prescription", title: "Issue Prescription", icon: Pill },
  { key: "test", title: "Order Test", icon: FlaskConical },
  { key: "notes", title: "Upload Clinical Notes", icon: Upload },
  { key: "referral", title: "Refer Patient", icon: Share2 },
];

const queueStatusStyle = {
  waiting: "bg-yellow-100 text-yellow-800 border-yellow-200",
  "in-consultation": "bg-blue-100 text-blue-800 border-blue-200",
  scheduled: "bg-gray-100 text-gray-800 border-gray-200",
  consulted: "bg-green-100 text-green-800 border-green-200",
};

const queueStatusLabel = {
  waiting: "Waiting",
  "in-consultation": "In consultation",
  scheduled: "Scheduled",
  consulted: "Consulted",
};

const alertStyle = {
  critical: "border-l-4 border-[var(--brandRed)] bg-red-50",
  warning: "border-l-4 border-yellow-400 bg-yellow-50",
  info: "border-l-4 border-[var(--brandColor)] bg-[var(--brandColorLight)]",
};

function StatCard({ title, value, color, icon: Icon }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[var(--borderSoft)] bg-white p-4 shadow-[var(--shadowSoft)]">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
        style={{ background: color }}
      >
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs text-[var(--textLight)]">{title}</p>
        <p className="text-2xl font-extrabold text-[var(--textDark)]">{value}</p>
      </div>
    </div>
  );
}

export default function DoctorDashboard() {
    const { queue, summary, isLoading, isError, updateStatus } = useDoctorQueue();
  const statValue = (value) => (isLoading || isError ? "-" : value);
  const [tasks, setTasks] = useState(clinicalTasks);
  const [messages, setMessages] = useState(initialStaffMessages);
  const [recipient, setRecipient] = useState(staffContacts[0]);
  const [draft, setDraft] = useState("");
  const [activeAction, setActiveAction] = useState(null);
  const [toast, setToast] = useState("");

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

  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const sendStaffMessage = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), from: "You", to: recipient, text, time, mine: true },
    ]);
    setDraft("");
  };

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
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--textDark)]">Doctor Dashboard</h1>
        <p className="text-sm text-[var(--textLight)]">
          Today's clinic, appointment queue, patient alerts and staff messages
        </p>
      </div>

      {/* Today's Clinic */}
      <section className="space-y-4">
        <h2 className="font-semibold text-[var(--textDark)]">Today's Clinic</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard title="Appointments Today" value={clinicOverview.appointmentsToday} color="var(--brandColor)" icon={CalendarCheck} />
          <StatCard title="Waiting Patients" value={clinicOverview.waitingPatients} color="#f59e0b" icon={Clock} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard title="Consulted" value={consultationSummary.consulted} color="var(--brandAccent)" icon={CheckCircle2} />
          <StatCard title="Prescribed" value={consultationSummary.prescribed} color="var(--brandColorDark)" icon={Pill} />
          <StatCard title="Follow-Ups" value={consultationSummary.followUps} color="var(--brandRed)" icon={Repeat} />
        </div>
      </section>

      {/* Quick Actions */}
      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-semibold text-[var(--textDark)]">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.key}
                onClick={() => setActiveAction(action.key)}
                className="flex flex-col items-center gap-2 rounded-xl border border-[var(--borderLight)] px-3 py-4 text-center text-sm font-medium transition-colors hover:bg-[var(--brandColorLight)] hover:text-[var(--brandColor)]"
              >
                <Icon size={20} />
                <span>{action.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Today's Appointments Queue */}
      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-semibold text-[var(--textDark)]">Today's Appointments Queue</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                <th className="py-2 pr-3 font-medium">Time</th>
                <th className="py-2 pr-3 font-medium">Patient</th>
                <th className="py-2 pr-3 font-medium">Reason</th>
                <th className="py-2 pr-3 font-medium">Type</th>
                <th className="py-2 pr-3 font-medium">Status</th>
                <th className="py-2 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {(isLoading || isError || queue.length === 0) && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-[var(--textLight)]">
                    {isLoading
                      ? "Loading appointments…"
                      : isError
                        ? "Could not load appointments"
                        : "No appointments today"}
                  </td>
                </tr>
              )}
              {queue.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-[var(--borderLight)] transition-colors hover:bg-[var(--brandColorLight)]"
                >
                  <td className="py-3 pr-3 text-[var(--textLight)]">{row.time}</td>
                  <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{row.patient}</td>
                  <td className="py-3 pr-3 text-[var(--textLight)]">{row.reason}</td>
                  <td className="py-3 pr-3 text-[var(--textLight)]">{row.type}</td>
                  <td className="py-3 pr-3">
                    <span className={`rounded-full border px-2 py-1 text-xs font-medium ${queueStatusStyle[row.status]}`}>
                      {queueStatusLabel[row.status]}
                    </span>
                  </td>
                  <td className="py-3">
                    {row.status === "waiting" && (
                      <button
                        onClick={() => setQueueStatus(row.id, "in-consultation")}
                        disabled={updateStatus.isPending}
                        className="rounded-lg bg-[var(--brandColor)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--brandColorDark)]"
                      >
                        Start
                      </button>
                    )}
                    {row.status === "in-consultation" && (
                      <button
                        onClick={() => setQueueStatus(row.id, "consulted")}
                        disabled={updateStatus.isPending}
                        className="rounded-lg bg-[var(--brandAccent)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--btnAccentHover)]"
                      >
                        Complete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Patient Alerts & Clinical Tasks */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className={`${card} p-5`}>
          <h2 className="mb-4 font-semibold text-[var(--textDark)]">Patient Alerts</h2>
          <div className="space-y-3">
            {patientAlerts.map((alert) => (
              <div key={alert.id} className={`rounded-lg p-3 ${alertStyle[alert.level]}`}>
                <p className="text-sm font-medium text-[var(--textDark)]">{alert.message}</p>
                <p className="mt-1 text-xs text-[var(--textLight)]">{alert.time}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${card} p-5`}>
          <h2 className="mb-4 font-semibold text-[var(--textDark)]">Clinical Tasks</h2>
          <div className="space-y-3">
            {tasks.map((task) => (
              <label
                key={task.id}
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--borderLight)] p-3 transition-colors hover:bg-[var(--brandColorLight)]"
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  className="mt-1 h-4 w-4 accent-[var(--brandAccent)]"
                />
                <div>
                  <p className={`text-sm font-medium ${task.done ? "text-[var(--textMuted)] line-through" : "text-[var(--textDark)]"}`}>
                    {task.title}
                  </p>
                  <p className="text-xs text-[var(--textLight)]">{task.due}</p>
                </div>
              </label>
            ))}
          </div>
        </section>
      </div>

      {/* Secure Staff Messaging */}
      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-semibold text-[var(--textDark)]">Secure Staff Messaging</h2>
        <div className="mb-4 max-h-64 space-y-3 overflow-y-auto">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.mine ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                  m.mine
                    ? "bg-[var(--brandColor)] text-white"
                    : "border border-[var(--borderLight)] bg-[var(--bgLight)] text-[var(--textDark)]"
                }`}
              >
                <p className={`mb-0.5 text-xs ${m.mine ? "text-white/80" : "text-[var(--textLight)]"}`}>
                  {m.mine ? `You to ${m.to}` : m.from} · {m.time}
                </p>
                <p>{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={sendStaffMessage} className="flex flex-col gap-2 sm:flex-row">
          <select
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            aria-label="Recipient"
            className="rounded-lg border border-[var(--borderLight)] px-3 py-2 text-sm outline-none focus:border-[var(--brandColor)]"
          >
            {staffContacts.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a message…"
            className="flex-1 rounded-lg border border-[var(--borderLight)] px-3 py-2 text-sm outline-none focus:border-[var(--brandColor)]"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--brandColorDark)]"
          >
            <Send size={16} /> Send
          </button>
        </form>
      </section>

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