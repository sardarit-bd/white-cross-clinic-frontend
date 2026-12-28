"use client";

import { useState } from "react";
import { X } from "lucide-react";
import PatientSelect from "./PatientSelect";
const patientField = { name: "patient", label: "Patient", type: "patient" };

export const actionForms = {
  consultation: {
    title: "Start Consultation",
    submit: "Start consultation",
    success: "Consultation started (demo data).",
    fields: [
      patientField,
      { name: "complaint", label: "Reason for visit", type: "textarea", required: false },
    ],
  },
  prescription: {
    title: "Issue Prescription",
    submit: "Issue prescription",
    success: "Prescription issued (demo data).",
    fields: [
      patientField,
      { name: "medication", label: "Medication", type: "text" },
      { name: "dose", label: "Dose and frequency", type: "text" },
      { name: "instructions", label: "Instructions", type: "textarea", required: false },
    ],
  },
  test: {
    title: "Order Test",
    submit: "Order test",
    success: "Test ordered (demo data).",
    fields: [
      patientField,
      { name: "test", label: "Test", type: "text" },
      { name: "priority", label: "Priority", type: "select", options: ["Routine", "Urgent"] },
    ],
  },
  notes: {
    title: "Upload Clinical Notes",
    submit: "Save notes",
    success: "Clinical notes saved (demo data).",
    fields: [
      patientField,
      { name: "note", label: "Clinical notes", type: "textarea" },
      { name: "file", label: "Attach file (optional)", type: "file", required: false },
    ],
  },
  referral: {
    title: "Refer Patient",
    submit: "Send referral",
    success: "Referral sent (demo data).",
    fields: [
      patientField,
      {
        name: "department",
        label: "Refer to",
        type: "select",
        options: ["Cardiology", "Endocrinology", "Neurology", "Physiotherapy"],
      },
      { name: "reason", label: "Reason for referral", type: "textarea" },
    ],
  },
};

const inputClass =
  "w-full rounded-lg border border-[var(--borderLight)] px-3 py-2 text-sm outline-none focus:border-[var(--brandColor)]";

export default function QuickActionModal({ actionKey, patients, onClose, onSubmit }) {
  const config = actionForms[actionKey];
  const [values, setValues] = useState({});

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "file" ? files?.[0]?.name || "" : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  const renderField = (field) => {
    const common = {
      id: field.name,
      name: field.name,
      required: field.required !== false,
      className: inputClass,
    };
    if (field.type === "patient" && actionKey === "prescription") {
      return (
        <PatientSelect
          id={field.name}
          options={patients}
          value={values[field.name] || ""}
          onChange={(value) =>
            setValues((prev) => ({ ...prev, [field.name]: value }))
          }
          required={field.required !== false}
        />
      );
    }
    if (field.type === "textarea") {
      return <textarea {...common} rows={3} value={values[field.name] || ""} onChange={handleChange} />;
    }
    if (field.type === "file") {
      return <input {...common} type="file" onChange={handleChange} />;
    }
    if (field.type === "patient" || field.type === "select") {
      const options = field.type === "patient" ? patients : field.options;
      return (
        <select {...common} value={values[field.name] || ""} onChange={handleChange}>
          <option value="">Select…</option>
          {options.map((option) => {
            const value = option.value ?? option;
            return (
              <option key={value} value={value}>{option.label ?? option}</option>
            );
          })}
        </select>
      );
    }
    return <input {...common} type="text" value={values[field.name] || ""} onChange={handleChange} />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={config.title}
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-(--textDark)">{config.title}</h2>
          <button onClick={onClose} aria-label="Close" className="text-[var(--textLight)] hover:text-[var(--textDark)]">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {config.fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-1 block text-sm font-medium text-[var(--textDark)]">
                {field.label}
              </label>
              {renderField(field)}
            </div>
          ))}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--borderLight)] px-4 py-2 text-sm text-[var(--textMedium)] hover:bg-[var(--bgGray)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--brandColorDark)]"
            >
              {config.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}