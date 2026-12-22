"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Trash2, Pencil, Clock, Sun, Moon } from "lucide-react";
import { useDoctorSchedule } from "@/hooks/useDoctorSchedule";

const daysOfWeek = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
];
const shifts = [
  { key: "morning", label: "Morning", icon: Sun },
  { key: "evening", label: "Evening", icon: Moon },
];
const card = "rounded-2xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";
const choice = (active) =>
  `rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
    active
      ? "border-[var(--brandColor)] bg-[var(--brandColor)] text-white"
      : "border-[var(--borderLight)] text-[var(--textDark)] hover:bg-[var(--brandColorLight)]"
  }`;

export default function DoctorSchedulePage() {
  const [selectedDay, setSelectedDay] = useState("");
  const [shift, setShift] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [editingId, setEditingId] = useState(null);

  const { schedules, isLoading, isError, updateSchedule } = useDoctorSchedule();
  const allSchedules = schedules ?? [];
  const busy = updateSchedule.isPending || !schedules;

  const resetForm = () => {
    setSelectedDay("");
    setShift("");
    setFrom("");
    setTo("");
    setEditingId(null);
  };

  const persist = async (updatedSchedules, message) => {
    try {
      await updateSchedule.mutateAsync(updatedSchedules);
      toast.success(message);
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save the schedule");
      return false;
    }
  };

  const saveSchedule = async () => {
    if (!selectedDay || !shift || !from || !to) return;

    const slot = { day: selectedDay, shift, from, to };
    const updatedSchedules = editingId
      ? allSchedules.map((s) => (s._id === editingId ? { ...s, ...slot } : s))
      : [...allSchedules, slot];

    if (await persist(updatedSchedules, "Schedule saved")) resetForm();
  };

  const handleEdit = (s) => {
    setSelectedDay(s.day);
    setShift(s.shift);
    setFrom(s.from);
    setTo(s.to);
    setEditingId(s._id);
  };

  const handleDelete = async (id) => {
    const deleted = await persist(
      allSchedules.filter((s) => s._id !== id),
      "Schedule deleted",
    );
    if (deleted && editingId === id) resetForm();
  };

  return (
    <div className="space-y-6">
      <header className="rounded-2xl bg-gradient-to-r from-[var(--brandColor)] to-[var(--brandColorDark)] p-6 text-white shadow-[var(--shadowSoft)]">
        <h1 className="text-2xl font-bold">Manage Your Schedule</h1>
        <p className="mt-1 text-sm text-white/80">
          Set your weekly availability for patient appointments
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[360px_1fr] xl:items-start">
        <section className={`${card} space-y-5 p-5`}>
          <h2 className="font-semibold text-[var(--textDark)]">
            {editingId ? "Edit Schedule" : "Add New Schedule"}
          </h2>

          <div>
            <p className="mb-2 text-sm font-medium text-[var(--textLight)]">Day of Week</p>
            <div className="flex flex-wrap gap-2">
              {daysOfWeek.map((day) => (
                <button key={day} type="button" onClick={() => setSelectedDay(day)} aria-pressed={selectedDay === day} className={choice(selectedDay === day)}>
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-[var(--textLight)]">Shift</p>
            <div className="grid grid-cols-2 gap-2">
              {shifts.map(({ key, label, icon: Icon }) => (
                <button key={key} type="button" onClick={() => setShift(key)} aria-pressed={shift === key} className={`flex items-center justify-center gap-2 ${choice(shift === key)}`}>
                  <Icon size={16} /> {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              ["Start Time", from, setFrom],
              ["End Time", to, setTo],
            ].map(([label, value, setValue]) => (
              <label key={label} className="text-sm font-medium text-[var(--textLight)]">
                {label}
                <input
                  type="time"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[var(--borderLight)] px-3 py-2 text-[var(--textDark)] outline-none focus:border-[var(--brandColor)]"
                />
              </label>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={saveSchedule}
              disabled={busy || !selectedDay || !shift || !from || !to}
              className="flex-1 rounded-xl bg-[var(--brandColor)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--brandColorDark)] disabled:opacity-50"
            >
              {editingId ? "Update Schedule" : "Save Schedule"}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className={choice(false)}>
                Cancel
              </button>
            )}
          </div>
        </section>

        <section className={`${card} p-5`}>
          <h2 className="mb-4 font-semibold text-[var(--textDark)]">
            Your Schedules ({allSchedules.length})
          </h2>

          {allSchedules.length === 0 ? (
            <p className="py-10 text-center text-sm text-[var(--textLight)]">
              {isLoading ? "Loading schedule…" : isError ? "Could not load schedule" : "No schedules yet"}
            </p>
          ) : (
            <ul className="divide-y divide-[var(--borderLight)]">
              {daysOfWeek.map((day) => {
                const slots = allSchedules.filter((s) => s.day === day);
                if (slots.length === 0) return null;

                return (
                  <li key={day} className="flex flex-col gap-3 py-4 sm:flex-row">
                    <p className="w-28 shrink-0 pt-2 font-semibold text-[var(--textDark)]">{day}</p>
                    <div className="flex flex-1 flex-col gap-2">
                      {slots.map((s) => {
                        const Icon = s.shift === "morning" ? Sun : Moon;

                        return (
                          <div key={s._id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bgLight)] px-3 py-2">
                            <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--textDark)]">
                              <Icon size={16} className={s.shift === "morning" ? "text-yellow-500" : "text-blue-500"} />
                              <span className="capitalize">{s.shift}</span>
                              <span className="flex items-center gap-1 font-medium">
                                <Clock size={14} /> {s.from} - {s.to}
                              </span>
                            </div>
                            <div className="flex gap-1">
                              <button type="button" onClick={() => handleEdit(s)} aria-label="Edit schedule" className="rounded-lg p-2 text-[var(--brandColor)] hover:bg-white">
                                <Pencil size={16} />
                              </button>
                              <button type="button" onClick={() => handleDelete(s._id)} disabled={busy} aria-label="Delete schedule" className="rounded-lg p-2 text-red-600 hover:bg-white disabled:opacity-50">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}