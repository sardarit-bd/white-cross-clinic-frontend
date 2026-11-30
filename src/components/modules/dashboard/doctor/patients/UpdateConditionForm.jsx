"use client";

import { useState } from "react";

export default function UpdateConditionForm({ patientId, initialCondition }) {
  const [condition, setCondition] = useState(initialCondition);
  const [notes, setNotes] = useState("");

  const updateCondition = async () => {
    console.log("API → Update condition:", { patientId, condition, notes });
  };

  return (
    <div className="rounded-xl border border-[var(--borderSoft)] bg-white p-5">
      <h3 className="mb-4 text-base font-semibold text-[var(--textDark)]">Update Condition</h3>

      <label className="text-sm font-medium text-[var(--textMedium)]">Condition</label>
      <input
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        className="mb-4 mt-1 w-full rounded-lg border border-[var(--borderLight)] bg-white px-3 py-2.5 text-sm text-[var(--textDark)] outline-none transition focus:border-[var(--brandColor)] focus:ring-2 focus:ring-[var(--brandColorLight)]"
      />

      <label className="text-sm font-medium text-[var(--textMedium)]">Notes</label>
      <textarea
        rows={3}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Add clinical notes…"
        className="mt-1 w-full rounded-lg border border-[var(--borderLight)] bg-white px-3 py-2.5 text-sm text-[var(--textDark)] outline-none transition focus:border-[var(--brandColor)] focus:ring-2 focus:ring-[var(--brandColorLight)]"
      ></textarea>

      <button
        className="mt-4 w-full rounded-lg bg-[var(--brandColor)] py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[var(--brandColorDark)]"
        onClick={updateCondition}
      >
        Save Condition
      </button>
    </div>
  );
}