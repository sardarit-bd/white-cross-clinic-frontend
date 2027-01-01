"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { card, inputClass, primaryBtn, PageHeader, Field } from "@/components/modules/dashboard/receptionist/ReceptionUI";
import { usePatientSearch, useRegisterPatient } from "@/hooks/useReception";

const emptyForm = { name: "", phone: "", email: "", dob: "", gender: "", address: "", emergency: "" };

export default function ReceptionRegistrationPage() {
  const [form, setForm] = useState(emptyForm);
  const [query, setQuery] = useState("");
  const { data: patients = [] } = usePatientSearch(query);
  const register = useRegisterPatient();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const [firstName, ...rest] = form.name.trim().split(/\s+/);
    if (!rest.length || !form.phone.trim() || !form.email.trim()) {
      toast.error("First and last name, phone and email are required");
      return;
    }
    register.mutate(
      {
        firstName,
        lastName: rest.join(" "),
        phone: form.phone.trim(),
        email: form.email.trim(),
        gender: form.gender,
        ...(form.dob && { dateOfBirth: form.dob }),
      },
      {
        onSuccess: () => {
          setForm(emptyForm);
          toast.success("Patient registered");
        },
      },
    );
  };

  const filtered = patients.map((p) => ({
    id: p.id,
    name: p.firstName + " " + p.lastName,
    phone: p.phone || "-",
    email: p.email,
    registered: new Date(p.createdAt).toLocaleDateString("en-GB"),
  }));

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
          <Field label="Email *">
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
            <input disabled placeholder="Not saved yet" name="address" value={form.address} onChange={handleChange} className={inputClass} />
          </Field>
          <Field label="Emergency contact">
            <input disabled placeholder="Not saved yet" name="emergency" value={form.emergency} onChange={handleChange} className={inputClass} />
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
              placeholder="Search name, phone or email…"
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
                    <td className="py-3 pr-3 text-[var(--textLight)]">{p.id.slice(0, 8)}</td>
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