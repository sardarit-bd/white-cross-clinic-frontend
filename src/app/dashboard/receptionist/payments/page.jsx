"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Wallet, Receipt, RotateCcw } from "lucide-react";
import { card, inputClass, primaryBtn, outlineBtn, StatusBadge, PageHeader, StatCard, Field } from "@/components/modules/dashboard/receptionist/ReceptionUI";
import {
  initialPayments,
  services,
  paymentMethods,
  formatMoney,
  nowTime,
} from "@/components/modules/dashboard/receptionist/receptionistDemoData";

const emptyForm = {
  patient: "",
  service: services[0].name,
  amount: services[0].price,
  method: paymentMethods[0],
};

export default function ReceptionPaymentsPage() {
  const [payments, setPayments] = useState(initialPayments);
  const [form, setForm] = useState(emptyForm);

  const collected = payments.filter((p) => p.status === "Paid").reduce((sum, p) => sum + p.amount, 0);
  const refundedCount = payments.filter((p) => p.status === "Refunded").length;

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
    setPayments([
      {
        id: `PAY-${3026 + payments.length - initialPayments.length}`,
        patient: form.patient.trim(),
        service: form.service,
        amount: Number(form.amount),
        method: form.method,
        status: "Paid",
        time: nowTime(),
      },
      ...payments,
    ]);
    setForm(emptyForm);
    toast.success("Payment processed");
  };

  const refund = (id) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status: "Refunded" } : p)));
    toast.success("Payment refunded");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Payments" subtitle="Process payments and review today's transactions" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Collected Today" value={formatMoney(collected)} icon={Wallet} color="var(--brandAccent)" />
        <StatCard title="Transactions" value={payments.length} icon={Receipt} color="var(--brandColor)" />
        <StatCard title="Refunds" value={refundedCount} icon={RotateCcw} color="var(--brandRed)" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <form onSubmit={handleSubmit} className={`${card} space-y-3 p-5`}>
          <h2 className="font-semibold text-[var(--textDark)]">Process Payment</h2>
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
          <div className="grid grid-cols-2 gap-3">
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
            <Field label="Method">
              <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} className={inputClass}>
                {paymentMethods.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </Field>
          </div>
          <button type="submit" className={`${primaryBtn} w-full`}>
            Process payment
          </button>
        </form>

        <section className={`${card} p-5 xl:col-span-2`}>
          <h2 className="mb-4 font-semibold text-[var(--textDark)]">Payment History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                  <th className="py-2 pr-3 font-medium">Ref</th>
                  <th className="py-2 pr-3 font-medium">Patient</th>
                  <th className="py-2 pr-3 font-medium">Service</th>
                  <th className="py-2 pr-3 font-medium">Method</th>
                  <th className="py-2 pr-3 font-medium">Amount</th>
                  <th className="py-2 pr-3 font-medium">Time</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-[var(--borderLight)] transition-colors last:border-0 hover:bg-[var(--brandColorLight)]"
                  >
                    <td className="py-3 pr-3 text-[var(--textLight)]">{p.id}</td>
                    <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{p.patient}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{p.service}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{p.method}</td>
                    <td className="py-3 pr-3 text-[var(--textDark)]">{formatMoney(p.amount)}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{p.time}</td>
                    <td className="py-3 pr-3">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="py-3">
                      {p.status === "Paid" && (
                        <button type="button" onClick={() => refund(p.id)} className={outlineBtn}>
                          Refund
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