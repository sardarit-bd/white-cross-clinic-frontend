"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Receipt, CheckCircle2, FileText, Download } from "lucide-react";
import {
  card,
  Badge,
  PageHeader,
  StatCard,
} from "@/components/modules/dashboard/patient/PatientUI";

// For "Due" invoices `date` is the due date, for "Paid" invoices it is the payment date.
const initialInvoices = [
  { id: "INV-1042", label: "Blood test panel", amount: 85, status: "Due", date: "5 Dec 2026" },
  { id: "INV-1038", label: "GP consultation", amount: 60, status: "Due", date: "12 Dec 2026" },
  { id: "INV-1021", label: "Vaccination", amount: 45, status: "Paid", date: "18 Nov 2026" },
  { id: "INV-1009", label: "Physiotherapy session", amount: 70, status: "Paid", date: "2 Nov 2026" },
  { id: "INV-0990", label: "Vitamin D test", amount: 39, status: "Paid", date: "14 Oct 2026" },
];

const money = (n) => `£${n.toFixed(2)}`;
const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function PatientPayments() {
  const [invoices, setInvoices] = useState(initialInvoices);

  const due = invoices.filter((i) => i.status === "Due");
  const outstandingTotal = due.reduce((sum, i) => sum + i.amount, 0);
  const paidTotal = invoices.filter((i) => i.status === "Paid").reduce((sum, i) => sum + i.amount, 0);

  const pay = (id) => {
    setInvoices((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "Paid", date: today() } : i))
    );
    toast.success("Demo: payment received");
  };

  const payAll = () => {
    setInvoices((prev) =>
      prev.map((i) => (i.status === "Due" ? { ...i, status: "Paid", date: today() } : i))
    );
    toast.success("Demo: all outstanding invoices paid");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Payments" subtitle="Your invoices and payment history">
        {due.length > 0 && (
          <button
            onClick={payAll}
            className="rounded-lg bg-[var(--brandAccent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--btnAccentHover)]"
          >
            Pay all outstanding ({money(outstandingTotal)})
          </button>
        )}
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Outstanding" value={money(outstandingTotal)} color="var(--brandRed)" icon={Receipt} />
        <StatCard title="Paid" value={money(paidTotal)} color="var(--brandAccent)" icon={CheckCircle2} />
        <StatCard title="Invoices" value={invoices.length} color="var(--brandColor)" icon={FileText} />
      </div>

      <div className={`${card} overflow-x-auto p-5`}>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
              <th className="py-2 pr-3 font-medium">Invoice</th>
              <th className="py-2 pr-3 font-medium">Description</th>
              <th className="py-2 pr-3 font-medium">Due / Paid on</th>
              <th className="py-2 pr-3 font-medium">Amount</th>
              <th className="py-2 pr-3 font-medium">Status</th>
              <th className="py-2 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((i) => (
              <tr key={i.id} className="border-b border-[var(--borderLight)] transition-colors hover:bg-[var(--brandColorLight)]">
                <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{i.id}</td>
                <td className="py-3 pr-3 text-[var(--textMedium)]">{i.label}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{i.date}</td>
                <td className="py-3 pr-3 font-semibold text-[var(--textDark)]">{money(i.amount)}</td>
                <td className="py-3 pr-3">
                  <Badge tone={i.status === "Paid" ? "green" : "yellow"}>{i.status}</Badge>
                </td>
                <td className="py-3">
                  {i.status === "Due" ? (
                    <button
                      onClick={() => pay(i.id)}
                      className="rounded-lg bg-[var(--brandColor)] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
                    >
                      Pay now
                    </button>
                  ) : (
                    <button
                      onClick={() => toast("Demo: receipt download would start here")}
                      className="flex items-center gap-1.5 rounded-lg border border-[var(--brandColor)] px-3 py-1.5 text-xs font-medium text-[var(--brandColor)] transition-colors hover:bg-[var(--brandColorLight)]"
                    >
                      <Download size={14} /> Receipt
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}