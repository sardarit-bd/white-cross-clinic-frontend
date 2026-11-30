"use client";

import Link from "next/link";
import {
  CalendarCheck,
  Pill,
  TestTube,
  Receipt,
  MessageSquare,
  Video,
  ShoppingBag,
  Clock,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

/* ---------------------------
   Static demo data
---------------------------- */
const stats = [
  {
    title: "Upcoming Appointments",
    value: 3,
    color: "var(--brandColor)",
    icon: CalendarCheck,
  },
  { title: "Prescriptions", value: 5, color: "var(--brandAccent)", icon: Pill },
  {
    title: "Test Results",
    value: 7,
    color: "var(--brandColorDark)",
    icon: TestTube,
  },
  {
    title: "Outstanding Invoices",
    value: 2,
    color: "var(--brandRed)",
    icon: Receipt,
  },
];

const nextAppointment = {
  doctor: "Dr Smith",
  specialty: "General Practice",
  date: "14 Nov",
  time: "10:00 AM",
  type: "Video Consultation",
};

const recentMessages = [
  {
    id: 1,
    from: "Dr Smith",
    text: "Your blood test results are ready to view.",
    time: "2 hrs ago",
  },
  {
    id: 2,
    from: "Reception",
    text: "Your appointment on 14 Nov has been confirmed.",
    time: "Yesterday",
  },
  {
    id: 3,
    from: "Pharmacy",
    text: "Your repeat prescription is ready for delivery.",
    time: "2 days ago",
  },
];

const timeline = [
  {
    id: 1,
    date: "02 Nov 2026",
    title: "Blood Test",
    note: "Full blood count and vitamin panel completed",
  },
  {
    id: 2,
    date: "20 Oct 2026",
    title: "GP Consultation",
    note: "Follow-up on blood pressure readings",
  },
  {
    id: 3,
    date: "05 Sep 2026",
    title: "Vaccination",
    note: "Seasonal flu vaccine administered",
  },
  {
    id: 4,
    date: "18 Jul 2026",
    title: "X-Ray",
    note: "Chest X-ray, no abnormalities reported",
  },
];

const ordersAndPayments = [
  {
    id: "ORD-1042",
    item: "Home Blood Test Kit",
    amount: "£89.00",
    status: "paid",
  },
  {
    id: "ORD-1038",
    item: "Blood Pressure Monitor",
    amount: "£34.50",
    status: "paid",
  },
  {
    id: "INV-2207",
    item: "Consultation Fee",
    amount: "£120.00",
    status: "unpaid",
  },
];

const shopShortcuts = [
  { title: "Laboratory Tests", href: "/book-test" },
  { title: "Medical Products", href: "/online-shop" },
  { title: "Self-Collect Kits", href: "/order-kits" },
];

const paymentStatusStyle = {
  paid: "bg-green-100 text-green-800 border-green-200",
  unpaid: "bg-yellow-100 text-yellow-800 border-yellow-200",
};

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export default function PatientDashboard() {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[var(--textDark)] mb-2">
          Welcome, {user?.name || "Patient"}
        </h1>
        <p className="text-[var(--textLight)]">
          Your appointments, records and orders in one place
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="rounded-2xl p-6 bg-white shadow-[var(--shadowCard)] hover:shadow-lg transition-all flex flex-col justify-center min-h-[120px]"
              style={{ borderLeft: `6px solid ${stat.color}` }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm text-[var(--textLight)]">
                  {stat.title}
                </h3>
                <Icon size={18} className="text-[var(--textLight)]" />
              </div>
              <p className="text-3xl md:text-4xl font-extrabold mt-2 text-[var(--textDark)] tracking-wide">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Next Appointment + Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)]">
          <h2 className="font-semibold mb-4 text-[var(--textDark)]">
            Next Appointment
          </h2>
          <div className="p-4 border border-[var(--borderLight)] rounded-lg mb-4">
            <p className="font-medium text-[var(--brandColor)] text-lg">
              {nextAppointment.doctor}
            </p>
            <p className="text-sm text-[var(--textLight)] mt-1">
              {nextAppointment.specialty}
            </p>
            <div className="flex items-center gap-2 mt-3 text-sm text-[var(--textLight)]">
              <Clock size={14} />
              <span>
                {nextAppointment.date} · {nextAppointment.time}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-sm text-[var(--textLight)]">
              <Video size={14} className="text-blue-600" />
              <span>{nextAppointment.type}</span>
            </div>
          </div>
          <Link
            href="/dashboard/patient/appointments"
            className="block text-center rounded-xl px-4 py-3 text-sm font-medium bg-[var(--brandColor)] text-white hover:bg-[var(--brandColorDark)] transition-colors"
          >
            View All Appointments
          </Link>
        </div>

        <div className="lg:col-span-2 bg-white p-5 rounded-xl shadow-[var(--shadowCard)]">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare size={18} className="text-[var(--brandColor)]" />
            <h2 className="font-semibold text-[var(--textDark)]">
              Recent Messages
            </h2>
          </div>
          <div className="space-y-3">
            {recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="p-3 rounded-lg border border-[var(--borderLight)] hover:bg-[var(--brandColorLight)] transition"
              >
                <div className="flex justify-between items-center">
                  <p className="font-medium text-[var(--textDark)]">
                    {msg.from}
                  </p>
                  <span className="text-xs text-[var(--textLight)]">
                    {msg.time}
                  </span>
                </div>
                <p className="text-sm text-[var(--textLight)] mt-1">
                  {msg.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Medical Timeline + Orders & Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)]">
          <h2 className="font-semibold mb-4 text-[var(--textDark)]">
            Medical Timeline
          </h2>
          <div className="space-y-4">
            {timeline.map((entry) => (
              <div key={entry.id} className="flex gap-3">
                <div className="mt-1.5 w-3 h-3 rounded-full bg-[var(--brandColor)] shrink-0" />
                <div>
                  <p className="font-medium text-[var(--textDark)]">
                    {entry.title}
                  </p>
                  <p className="text-xs text-[var(--textLight)]">
                    {entry.date}
                  </p>
                  <p className="text-sm text-[var(--textLight)] mt-1">
                    {entry.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)]">
          <h2 className="font-semibold mb-4 text-[var(--textDark)]">
            Orders & Payments
          </h2>
          <div className="space-y-3">
            {ordersAndPayments.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-2 p-3 rounded-lg border border-[var(--borderLight)] hover:bg-[var(--brandColorLight)] transition"
              >
                <div>
                  <p className="font-medium text-[var(--textDark)]">
                    {row.item}
                  </p>
                  <p className="text-xs text-[var(--textLight)]">{row.id}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[var(--textDark)]">
                    {row.amount}
                  </p>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium border ${paymentStatusStyle[row.status]}`}
                  >
                    {capitalize(row.status)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shop shortcuts */}
      <div className="bg-white p-5 rounded-xl shadow-[var(--shadowCard)]">
        <div className="flex items-center gap-2 mb-4">
          <ShoppingBag size={18} className="text-[var(--brandColor)]" />
          <h2 className="font-semibold text-[var(--textDark)]">
            Shop Tests & Medical Products
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {shopShortcuts.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-center rounded-xl px-4 py-3 text-sm font-medium border border-[var(--borderLight)] hover:bg-[var(--brandColorLight)] hover:text-[var(--brandColor)] transition-all"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
