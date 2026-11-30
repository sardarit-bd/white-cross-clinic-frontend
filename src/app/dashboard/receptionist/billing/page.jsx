"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Receipt, AlertTriangle, CheckCircle2 } from "lucide-react";
import { card, inputClass, primaryBtn, outlineBtn, StatusBadge, PageHeader, StatCard, Field } from "@/components/modules/dashboard/receptionist/ReceptionUI";
import {
  initialInvoices,
  services,
  formatMoney,
} from "@/components/modules/dashboard/receptionist/receptionistDemoData";

const filters = ["All", "Unpaid", "Overdue", "Paid"];

export default function ReceptionBillingPage() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({ patient: "", service: services[0].name, amount: services[0].price });

  const outstanding = invoices
    .filter((i) => i.status !== "Paid")
    .reduce((sum, i) => sum + i.amount, 0);
  const overdueCount = invoices.filter((i) => i.status === "Overdue").length;
  const paidCount = invoices.filter((i) => i.status === "Paid").length;

  const handleServiceChange = (name) => {
    const svc = services.find((s) => s.name === name);
    setForm({ ...form, service: name, amount: svc ? svc.price : form.amount });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patient.trim() || !(Number(form.amount) > 0)) {
      toast.error("Enter a patient name and a valid amount");
      return;
    }
    const number = 1043 + invoices.length - initialInvoices.length;
    setInvoices([
      {
        id: `INV-${number}`,
        patient: form.patient.trim(),
        service: form.service,
        amount: Number(form.amount),
        issued: "Today",
        status: "Unpaid",
      },
      ...invoices,
    ]);
    setForm({ patient: "", service: services[0].name, amount: services[0].price });
    toast.success("Invoice created");
  };

  const markPaid = (id) => {
    setInvoices((prev) => prev.map((i) => (i.id === id ? { ...i, status: "Paid" } : i)));
    toast.success("Invoice marked as paid");
  };

  const visible = invoices.filter((i) => filter === "All" || i.status === filter);

  return (
    <div className="space-y-6">
      <PageHeader title="Billing" subtitle="Create invoices and track outstanding balances" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Outstanding" value={formatMoney(outstanding)} icon={Receipt} color="#f59e0b" />
        <StatCard title="Overdue Invoices" value={overdueCount} icon={AlertTriangle} color="var(--brandRed)" />
        <StatCard title="Paid Invoices" value={paidCount} icon={CheckCircle2} color="var(--brandAccent)" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <form onSubmit={handleSubmit} className={`${card} space-y-3 p-5`}>
          <h2 className="font-semibold text-[var(--textDark)]">New Invoice</h2>
          <Field label="Patient name *">
            <input
              value={form.patient}
              onChange={(e) => setForm({ ...form, patient: e.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Service">
            <select value={form.service} onChange={(e) => handleServiceChange(e.target.value)} className={inputClass}>
              {services.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Amount">
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className={inputClass}
            />
          </Field>
          <button type="submit" className={`${primaryBtn} w-full`}>
            Create invoice
          </button>
        </form>

        <section className={`${card} p-5 xl:col-span-2`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-[var(--textDark)]">Invoices</h2>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    filter === f
                      ? "border-[var(--brandColor)] bg-[var(--brandColor)] text-white"
                      : "border-[var(--borderLight)] text-[var(--textMedium)] hover:bg-[var(--brandColorLight)]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                  <th className="py-2 pr-3 font-medium">Invoice</th>
                  <th className="py-2 pr-3 font-medium">Patient</th>
                  <th className="py-2 pr-3 font-medium">Service</th>
                  <th className="py-2 pr-3 font-medium">Amount</th>
                  <th className="py-2 pr-3 font-medium">Issued</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-6 text-center text-[var(--textLight)]">
                      No invoices found.
                    </td>
                  </tr>
                )}
                {visible.map((i) => (
                  <tr
                    key={i.id}
                    className={`border-b border-[var(--borderLight)] transition-colors last:border-0 hover:bg-[var(--brandColorLight)] ${
                      i.status === "Overdue" ? "bg-red-50" : ""
                    }`}
                  >
                    <td className="py-3 pr-3 text-[var(--textLight)]">{i.id}</td>
                    <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{i.patient}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{i.service}</td>
                    <td className="py-3 pr-3 text-[var(--textDark)]">{formatMoney(i.amount)}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{i.issued}</td>
                    <td className="py-3 pr-3">
                      <StatusBadge status={i.status} />
                    </td>
                    <td className="py-3">
                      {i.status !== "Paid" && (
                        <button type="button" onClick={() => markPaid(i.id)} className={outlineBtn}>
                          Mark paid
                        </button>
                      )}
                    </td>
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