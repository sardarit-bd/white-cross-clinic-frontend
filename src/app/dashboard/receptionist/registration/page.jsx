"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { card, inputClass, primaryBtn, PageHeader, Field } from "@/components/modules/dashboard/receptionist/ReceptionUI";
import { initialPatients } from "@/components/modules/dashboard/receptionist/receptionistDemoData";

const emptyForm = { name: "", phone: "", email: "", dob: "", gender: "", address: "", emergency: "" };

export default function ReceptionRegistrationPage() {
  const [patients, setPatients] = useState(initialPatients);
  const [form, setForm] = useState(emptyForm);
  const [query, setQuery] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Name and phone number are required");
      return;
    }
    const newPatient = {
      id: `P-${1001 + patients.length}`,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      dob: form.dob,
      registered: "Today",
    };
    setPatients([newPatient, ...patients]);
    setForm(emptyForm);
    toast.success(`${newPatient.name} registered (${newPatient.id})`);
  };

  const filtered = patients.filter((p) =>
    `${p.name} ${p.phone} ${p.id}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Patient Registration" subtitle="Register new patients at the front desk" />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <form onSubmit={handleSubmit} className={`${card} space-y-3 p-5`}>
          <h2 className="font-semibold text-[var(--textDark)]">New Patient</h2>
          <Field label="Full name *">
            <input name="name" value={form.name} onChange={handleChange} className={inputClass} />
          </Field>
          <Field label="Phone *">
            <input name="phone" value={form.phone} onChange={handleChange} className={inputClass} />
          </Field>
          <Field label="Email">
            <input type="email" name="email" value={form.email} onChange={handleChange} className={inputClass} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date of birth">
              <input type="date" name="dob" value={form.dob} onChange={handleChange} className={inputClass} />
            </Field>
            <Field label="Gender">
              <select name="gender" value={form.gender} onChange={handleChange} className={inputClass}>
                <option value="">Select</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </Field>
          </div>
          <Field label="Address">
            <input name="address" value={form.address} onChange={handleChange} className={inputClass} />
          </Field>
          <Field label="Emergency contact">
            <input name="emergency" value={form.emergency} onChange={handleChange} className={inputClass} />
          </Field>
          <button type="submit" className={`${primaryBtn} w-full`}>
            Register patient
          </button>
        </form>

        <section className={`${card} p-5 xl:col-span-2`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-[var(--textDark)]">Recent Registrations</h2>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, phone or ID…"
              className={`${inputClass} sm:w-64`}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                  <th className="py-2 pr-3 font-medium">ID</th>
                  <th className="py-2 pr-3 font-medium">Patient</th>
                  <th className="py-2 pr-3 font-medium">Phone</th>
                  <th className="py-2 pr-3 font-medium">Email</th>
                  <th className="py-2 font-medium">Registered</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[var(--textLight)]">
                      No patients found.
                    </td>
                  </tr>
                )}
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-[var(--borderLight)] transition-colors last:border-0 hover:bg-[var(--brandColorLight)]"
                  >
                    <td className="py-3 pr-3 text-[var(--textLight)]">{p.id}</td>
                    <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{p.name}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{p.phone}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{p.email || "-"}</td>
                    <td className="py-3 text-[var(--textLight)]">{p.registered}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}