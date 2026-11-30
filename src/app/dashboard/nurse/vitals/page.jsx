"use client";

import { useState } from "react";

const patientOptions = ["Mohamed Ali", "Sarah Khan", "John Carter", "Emily Brown", "Ahmed Hassan"];

const initialRecords = [
  { id: 1, patient: "Mohamed Ali", hr: 78, bp: "120/80", temp: "36.8", spo2: 98, time: "08:30 AM" },
  { id: 2, patient: "Sarah Khan", hr: 96, bp: "135/88", temp: "37.9", spo2: 95, time: "08:45 AM" },
  { id: 3, patient: "John Carter", hr: 112, bp: "150/95", temp: "38.6", spo2: 91, time: "09:00 AM" },
];

const emptyForm = { patient: patientOptions[0], hr: "", bp: "", temp: "", spo2: "" };

export default function NurseVitals() {
  const [records, setRecords] = useState(initialRecords);
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.hr || !form.bp || !form.temp || !form.spo2) return;
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setRecords([{ id: Date.now(), ...form, time }, ...records]);
    setForm(emptyForm);
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[var(--brandColor)] focus:border-transparent transition-all";

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[var(--textDark)] mb-2">Vitals</h1>
        <p className="text-[var(--textLight)]">Record observations and update patient vitals</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)] space-y-4">
        <h2 className="font-semibold text-[var(--textDark)]">Record New Observation</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <select name="patient" value={form.patient} onChange={handleChange} className={inputClass}>
            {patientOptions.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <input name="hr" type="number" placeholder="Heart rate (bpm)" value={form.hr} onChange={handleChange} className={inputClass} />
          <input name="bp" type="text" placeholder="BP (e.g. 120/80)" value={form.bp} onChange={handleChange} className={inputClass} />
          <input name="temp" type="number" step="0.1" placeholder="Temp (°C)" value={form.temp} onChange={handleChange} className={inputClass} />
          <input name="spo2" type="number" placeholder="SpO2 (%)" value={form.spo2} onChange={handleChange} className={inputClass} />
        </div>
        <button
          type="submit"
          className="rounded-xl px-6 py-3 text-sm font-medium bg-[var(--brandColor)] text-white hover:bg-[var(--brandColorDark)] transition-colors"
        >
          Save Observation
        </button>
      </form>

      <div className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)] overflow-x-auto">
        <h2 className="font-semibold mb-4 text-[var(--textDark)]">Recent Observations</h2>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-[var(--textLight)] border-b border-[var(--borderLight)]">
              <th className="py-2 pr-3 font-medium">Patient</th>
              <th className="py-2 pr-3 font-medium">HR</th>
              <th className="py-2 pr-3 font-medium">BP</th>
              <th className="py-2 pr-3 font-medium">Temp</th>
              <th className="py-2 pr-3 font-medium">SpO2</th>
              <th className="py-2 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id} className="border-b border-[var(--borderLight)] hover:bg-[var(--brandColorLight)] transition">
                <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{r.patient}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{r.hr}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{r.bp}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{r.temp}°C</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{r.spo2}%</td>
                <td className="py-3 text-[var(--textLight)]">{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}