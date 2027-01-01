"use client";

import toast from "react-hot-toast";
import { Receipt, CheckCircle2, FileText, Download } from "lucide-react";
import {
  card,
  Badge,
  PageHeader,
  StatCard,
} from "@/components/modules/dashboard/patient/PatientUI";
import { usePatientInvoices } from "@/hooks/usePatientPortal";

const money = (n) => `£${n.toFixed(2)}`;
const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const getStatus = ({ paymentStatus, orderStatus }) => {
  if (paymentStatus === "paid") return "Paid";
  if (paymentStatus === "refunded") return "Refunded";
  if (paymentStatus === "partially_refunded") return "Partly refunded";
  return orderStatus === "cancelled" ? "Cancelled" : "Due";
};

const toInvoice = (order) => {
  const status = getStatus(order);
  const unpaid = status === "Due" || status === "Cancelled";
  return {
    id: order.id,
    number: order.orderNumber,
    label: order.description,
    amount: order.amount,
    status,
    date: unpaid
      ? `Ordered ${formatDate(order.createdAt)}`
      : formatDate(order.paidAt ?? order.createdAt),
  };
};

const statusTone = { Paid: "green", Due: "yellow" };

const pay = () => toast("Online payment is not available yet");

export default function PatientPayments() {
  const { data = [], isLoading, isError } = usePatientInvoices();
  const invoices = data.map(toInvoice);

  const due = invoices.filter((i) => i.status === "Due");
  const outstandingTotal = due.reduce((sum, i) => sum + i.amount, 0);
  const paidTotal = invoices.filter((i) => i.status === "Paid").reduce((sum, i) => sum + i.amount, 0);
  const emptyMessage =
    (isLoading && "Loading invoices...") ||
    (isError && "Could not load invoices.") ||
    (invoices.length === 0 && "No invoices found");

  return (
    <div className="space-y-6">
      <PageHeader title="Payments" subtitle="Your invoices and payment history">
        {due.length > 0 && (
          <button
            onClick={pay}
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
                <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{i.number}</td>
                <td className="py-3 pr-3 text-[var(--textMedium)]">{i.label}</td>
                <td className="py-3 pr-3 text-[var(--textLight)]">{i.date}</td>
                <td className="py-3 pr-3 font-semibold text-[var(--textDark)]">{money(i.amount)}</td>
                <td className="py-3 pr-3">
                  <Badge tone={statusTone[i.status]}>{i.status}</Badge>
                </td>
                <td className="py-3">
                  {i.status === "Due" && (
                    <button
                      onClick={pay}
                      className="rounded-lg bg-[var(--brandColor)] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
                    >
                      Pay now
                    </button>
                  )}
                  {i.status !== "Due" && i.status !== "Cancelled" && (
                    <button
                      onClick={() => toast("Receipt download is not available yet")}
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
        {emptyMessage && (
          <p className="py-8 text-center text-[var(--textLight)]">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
}
