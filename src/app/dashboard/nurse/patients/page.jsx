"use client";

import { useState } from "react";
import { Search } from "lucide-react";

const patients = [
  { id: 1, name: "Mohamed Ali", age: 54, bed: "A-01", condition: "Hypertension", status: "stable" },
  { id: 2, name: "Sarah Khan", age: 39, bed: "A-04", condition: "Post-op recovery", status: "watch" },
  { id: 3, name: "John Carter", age: 67, bed: "B-02", condition: "Pneumonia", status: "critical" },
  { id: 4, name: "Emily Brown", age: 28, bed: "B-05", condition: "Fracture, left arm", status: "stable" },
  { id: 5, name: "Ahmed Hassan", age: 61, bed: "C-03", condition: "Type 2 diabetes", status: "watch" },
  { id: 6, name: "Lucy Evans", age: 45, bed: "C-06", condition: "Wound care", status: "stable" },
];

const statusStyle = {
  stable: "bg-green-100 text-green-800 border-green-200",
  watch: "bg-yellow-100 text-yellow-800 border-yellow-200",
  critical: "bg-red-100 text-red-800 border-red-200",
};

export default function NurseAssignedPatients() {
  const [query, setQuery] = useState("");

  const filtered = patients.filter((p) =>
    `${p.name} ${p.bed} ${p.condition}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[var(--textDark)] mb-2">Assigned Patients</h1>
        <p className="text-[var(--textLight)]">Patients currently assigned to you</p>
      </div>

      <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-white">
        <Search size={18} className="text-[var(--textLight)]" />
        <input
          type="text"
          placeholder="Search by name, bed or condition"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="ml-2 w-full focus:outline-none text-[var(--textDark)]"
        />
      </div>

      <div className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-[var(--textLight)] border-b border-[var(--borderLight)]">
              <th className="py-2 pr-3 font-medium">Patient</th>
              <th className="py-2 pr-3 font-medium">Age</th>
              <th className="py-2 pr-3 font-medium">Bed</th>
              <th className="py-2 pr-3 font-medium">Condition</th>
              <th className="py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-[var(--borderLight)] hover:bg-[var(--brandColorLight)] transition">
                <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{p.name}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{p.age}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{p.bed}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{p.condition}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusStyle[p.status]}`}>
                    {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="text-center text-[var(--textLight)] py-8">No patients found</p>
        )}
      </div>
    </div>
  );
}