"use client";

import { useState } from "react";

const initialTasks = [
  { id: 1, time: "09:00 AM", patient: "Mohamed Ali", drug: "Amoxicillin", dose: "500 mg", status: "given" },
  { id: 2, time: "10:30 AM", patient: "Sarah Khan", drug: "Paracetamol", dose: "1 g", status: "due" },
  { id: 3, time: "11:00 AM", patient: "John Carter", drug: "Insulin", dose: "10 units", status: "due" },
  { id: 4, time: "12:00 PM", patient: "Emily Brown", drug: "Ibuprofen", dose: "400 mg", status: "upcoming" },
  { id: 5, time: "01:30 PM", patient: "Ahmed Hassan", drug: "Metformin", dose: "850 mg", status: "upcoming" },
];

const statusStyle = {
  given: "bg-green-100 text-green-800 border-green-200",
  due: "bg-yellow-100 text-yellow-800 border-yellow-200",
  upcoming: "bg-blue-100 text-blue-800 border-blue-200",
};

export default function NurseMedicationTasks() {
  const [tasks, setTasks] = useState(initialTasks);

  const markGiven = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: "given" } : t)));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[var(--textDark)] mb-2">Medication Tasks</h1>
        <p className="text-[var(--textLight)]">Medication administration record for today</p>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-xl shadow-[var(--shadowCard)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <p className="font-semibold text-[var(--textDark)]">
                {task.drug} <span className="text-[var(--textLight)] font-normal">({task.dose})</span>
              </p>
              <p className="text-sm text-[var(--textLight)]">{task.patient} · {task.time}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusStyle[task.status]}`}>
                {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
              </span>
              {task.status !== "given" && (
                <button
                  onClick={() => markGiven(task.id)}
                  className="rounded-lg px-4 py-2 text-sm font-medium bg-[var(--brandColor)] text-white hover:bg-[var(--brandColorDark)] transition-colors"
                >
                  Mark as Given
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}