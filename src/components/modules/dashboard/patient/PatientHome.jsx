"use client";

import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import {
  CalendarCheck,
  Pill,
  FlaskConical,
  Video,
  Receipt,
  FileText,
  Package,
  ShoppingBag,
  ArrowRight,
  Clock,
  Stethoscope,
  Activity,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

// ---------- Demo data (static until a backend exists) ----------

const nextAppointment = {
  doctor: "Dr. Smith",
  specialty: "General Practice",
  type: "Video consultation",
  date: "Tue, 8 Dec",
  time: "10:00 AM",
};

const stats = [
  { title: "Upcoming Appointments", value: 3, color: "var(--brandColor)", icon: CalendarCheck, href: "/dashboard/patient/appointments" },
  { title: "Prescriptions", value: 5, color: "var(--brandAccent)", icon: Pill, href: "/dashboard/patient/prescriptions" },
  { title: "Test Results", value: 7, color: "var(--brandColorDark)", icon: FlaskConical, href: "/dashboard/patient/test-results" },
];

const upcomingAppointments = [
  { id: 1, doctor: "Dr. Smith", date: "Tue, 8 Dec", time: "10:00 AM", type: "Video" },
  { id: 2, doctor: "Dr. Priya Patel", date: "Tue, 15 Dec", time: "02:30 PM", type: "In clinic" },
  { id: 3, doctor: "Nurse Emily Davis", date: "Tue, 22 Dec", time: "11:15 AM", type: "In clinic" },
];

const prescriptionRequests = [
  { id: 1, drug: "Amoxicillin", dose: "500 mg", note: "Repeat requested 2 days ago", status: "Pending", tone: "yellow" },
  { id: 2, drug: "Metformin", dose: "850 mg", note: "Approved by Dr. Smith", status: "Approved", tone: "blue" },
  { id: 3, drug: "Vitamin D3", dose: "1000 IU", note: "Ready for collection", status: "Ready", tone: "green" },
];

const invoices = [
  { id: "INV-1042", label: "Blood test panel", amount: "£85.00", due: "Due 5 Dec" },
  { id: "INV-1038", label: "GP consultation", amount: "£60.00", due: "Due 12 Dec" },
];

const orders = [
  { id: "ORD-2291", item: "Home blood test kit", status: "Shipped", tone: "blue", eta: "Arrives 3 Dec" },
  { id: "ORD-2275", item: "Vitamin D test", status: "Delivered", tone: "green", eta: "Delivered 24 Nov" },
];

const messages = [
  { id: 1, from: "Dr. Smith", preview: "Your blood results look good. We can go over them in your next appointment.", time: "2 hr ago", unread: true },
  { id: 2, from: "Reception", preview: "Your appointment on 8 Dec at 10:00 AM is confirmed.", time: "Yesterday", unread: false },
  { id: 3, from: "Nurse Emily Davis", preview: "Please fast for 8 hours before your blood test.", time: "2 days ago", unread: true },
];

const timeline = [
  { id: 1, date: "27 Nov 2026", title: "Blood test results", detail: "Full blood count results are available", icon: FlaskConical },
  { id: 2, date: "20 Nov 2026", title: "Prescription issued", detail: "Amoxicillin 500 mg", icon: Pill },
  { id: 3, date: "12 Nov 2026", title: "GP consultation", detail: "Follow-up visit with Dr. Smith", icon: Stethoscope },
  { id: 4, date: "28 Oct 2026", title: "Vitals recorded", detail: "BP 120/80, SpO2 98%", icon: Activity },
];

const healthRecords = [
  { id: 1, name: "Blood test report", date: "27 Nov 2026" },
  { id: 2, name: "Vaccination record", date: "15 Sep 2026" },
  { id: 3, name: "Consultation summary", date: "12 Nov 2026" },
];

const products = [
  { id: 1, name: "Home Blood Test Kit", price: "£49", image: "/images/kit1.webp" },
  { id: 2, name: "Vitamin & Mineral Test", price: "£39", image: "/images/test1.webp" },
  { id: 3, name: "Allergy Test Kit", price: "£79", image: "/images/kit2.webp" },
];

// ---------- Shared styles ----------

const card = "rounded-xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";
const row =
  "flex items-center gap-3 rounded-lg border border-[var(--borderLight)] p-3 transition-colors hover:bg-[var(--brandColorLight)]";

const badgeTone = {
  green: "bg-green-100 text-green-800 border-green-200",
  yellow: "bg-yellow-100 text-yellow-800 border-yellow-200",
  blue: "bg-blue-100 text-blue-800 border-blue-200",
  red: "bg-red-100 text-red-800 border-red-200",
};

function Badge({ tone, children }) {
  return (
    <span className={`shrink-0 rounded-full border px-2 py-1 text-xs font-medium ${badgeTone[tone]}`}>
      {children}
    </span>
  );
}

function SectionCard({ title, href, linkLabel = "View all", className = "", children }) {
  return (
    <section className={`${card} p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-semibold text-[var(--textDark)]">{title}</h2>
        {href && (
          <Link
            href={href}
            className="flex items-center gap-1 text-xs font-medium text-[var(--brandColor)] hover:underline"
          >
            {linkLabel} <ArrowRight size={14} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

// ---------- Page ----------

export default function PatientHome() {
  const { user } = useAuth();
  const firstName = (user?.name || "Patient").split(" ")[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--textDark)]">Welcome, {firstName}</h1>
          <p className="text-sm text-[var(--textLight)]">
            Your appointments, results, messages and orders in one place
          </p>
        </div>
        <Link
          href="/get-book"
          className="rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
        >
          + Book appointment
        </Link>
      </div>

      {/* Next Appointment */}
      <section className={`${card} p-5`}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--brandAccent)]">
          Next Appointment
        </p>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--brandColorLight)] text-[var(--brandColor)]">
              <Stethoscope size={22} />
            </div>
            <div>
              <p className="text-lg font-semibold text-[var(--textDark)]">{nextAppointment.doctor}</p>
              <p className="text-sm text-[var(--textLight)]">
                {nextAppointment.specialty} · {nextAppointment.type}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-[var(--textMedium)]">
                <CalendarCheck size={14} /> {nextAppointment.date}
                <Clock size={14} className="ml-2" /> {nextAppointment.time}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => toast.success("Demo: the video consultation room would open here")}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white shadow-md"
              style={{ background: "var(--brandGradient)" }}
            >
              <Video size={16} /> Join video consultation
            </button>
            <Link
              href="/dashboard/patient/appointments"
              className="rounded-lg border border-[var(--brandColor)] px-4 py-2 text-sm font-medium text-[var(--brandColor)] transition-colors hover:bg-[var(--brandColorLight)]"
            >
              View details
            </Link>
          </div>
        </div>
      </section>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.title}
              href={s.href}
              className="flex items-center gap-4 rounded-2xl border border-[var(--borderSoft)] bg-white p-4 shadow-[var(--shadowSoft)] transition-shadow hover:shadow-[var(--shadowHover)]"
            >
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                style={{ background: s.color }}
              >
                <Icon size={20} />
              </div>
              <div>
                <p className="text-xs text-[var(--textLight)]">{s.title}</p>
                <p className="text-2xl font-extrabold text-[var(--textDark)]">{s.value}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Upcoming appointments + Prescription requests */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard title="Upcoming Appointments" href="/dashboard/patient/appointments">
          <div className="space-y-3">
            {upcomingAppointments.map((a) => (
              <div key={a.id} className={`${row} justify-between`}>
                <div>
                  <p className="font-medium text-[var(--textDark)]">{a.doctor}</p>
                  <p className="text-sm text-[var(--textLight)]">
                    {a.date} · {a.time}
                  </p>
                </div>
                <Badge tone={a.type === "Video" ? "blue" : "green"}>{a.type}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Prescription Requests" href="/dashboard/patient/prescriptions">
          <div className="space-y-3">
            {prescriptionRequests.map((p) => (
              <div key={p.id} className={`${row} justify-between`}>
                <div>
                  <p className="font-medium text-[var(--textDark)]">
                    {p.drug} <span className="font-normal text-[var(--textLight)]">({p.dose})</span>
                  </p>
                  <p className="text-sm text-[var(--textLight)]">{p.note}</p>
                </div>
                <Badge tone={p.tone}>{p.status}</Badge>
              </div>
            ))}
          </div>
          <button
            onClick={() => toast.success("Demo: repeat prescription request sent")}
            className="mt-4 w-full rounded-lg border border-[var(--brandColor)] py-2 text-sm font-medium text-[var(--brandColor)] transition-colors hover:bg-[var(--brandColorLight)]"
          >
            Request repeat prescription
          </button>
        </SectionCard>
      </div>

      {/* Outstanding invoices + Order tracking */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard title="Outstanding Invoices" href="/dashboard/patient/payments">
          <div className="space-y-3">
            {invoices.map((i) => (
              <div key={i.id} className={row}>
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--brandColorLight)] text-[var(--brandColor)]">
                  <Receipt size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[var(--textDark)]">{i.label}</p>
                  <p className="text-xs text-[var(--textLight)]">
                    {i.id} · {i.due}
                  </p>
                </div>
                <p className="font-semibold text-[var(--textDark)]">{i.amount}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-[var(--textLight)]">
              Total outstanding <span className="font-semibold text-[var(--textDark)]">£145.00</span>
            </p>
            <Link
              href="/dashboard/patient/payments"
              className="rounded-lg bg-[var(--brandAccent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--btnAccentHover)]"
            >
              Pay now
            </Link>
          </div>
        </SectionCard>

        <SectionCard title="Order Tracking" href="/online-shop" linkLabel="Shop">
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className={row}>
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--brandColorLight)] text-[var(--brandColor)]">
                  <Package size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[var(--textDark)]">{o.item}</p>
                  <p className="text-xs text-[var(--textLight)]">
                    {o.id} · {o.eta}
                  </p>
                </div>
                <Badge tone={o.tone}>{o.status}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Recent Messages */}
      <SectionCard title="Recent Messages" href="/dashboard/patient/messages" linkLabel="Open messages">
        <div className="space-y-3">
          {messages.map((m) => (
            <div key={m.id} className="flex items-start gap-3 rounded-lg border border-[var(--borderLight)] p-3 transition-colors hover:bg-[var(--brandColorLight)]">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--brandColor)] text-sm font-semibold text-white">
                {m.from.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-[var(--textDark)]">{m.from}</p>
                  <span className="shrink-0 text-xs text-[var(--textLight)]">{m.time}</span>
                </div>
                <p className="truncate text-sm text-[var(--textLight)]">{m.preview}</p>
              </div>
              {m.unread && (
                <span
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--brandRed)]"
                  aria-label="Unread"
                />
              )}
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Medical Timeline + Health Records */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <SectionCard title="Medical Timeline" className="xl:col-span-2">
          <ol className="relative space-y-5 border-l-2 border-[var(--borderSoft)] pl-6">
            {timeline.map((t) => {
              const Icon = t.icon;
              return (
                <li key={t.id} className="relative">
                  <span className="absolute -left-[39px] grid h-7 w-7 place-items-center rounded-full bg-[var(--brandColor)] text-white ring-4 ring-white">
                    <Icon size={14} />
                  </span>
                  <p className="text-xs text-[var(--textLight)]">{t.date}</p>
                  <p className="font-medium text-[var(--textDark)]">{t.title}</p>
                  <p className="text-sm text-[var(--textLight)]">{t.detail}</p>
                </li>
              );
            })}
          </ol>
        </SectionCard>

        <SectionCard title="Health Records" href="/dashboard/patient/medical-records">
          <div className="space-y-3">
            {healthRecords.map((r) => (
              <div key={r.id} className={row}>
                <FileText size={18} className="shrink-0 text-[var(--brandColor)]" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[var(--textDark)]">{r.name}</p>
                  <p className="text-xs text-[var(--textLight)]">{r.date}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Shop */}
      <SectionCard title="Shop Tests & Medical Products" href="/online-shop" linkLabel="Visit shop">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.id}
              href="/online-shop"
              className="overflow-hidden rounded-xl border border-[var(--borderLight)] transition-shadow hover:shadow-[var(--shadowHover)]"
            >
              <div className="relative h-36 w-full bg-[var(--bgGray)]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <p className="text-sm font-medium text-[var(--textDark)]">{p.name}</p>
                <span className="font-semibold text-[var(--brandColor)]">{p.price}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-4">
          <Link
            href="/test/test-a-z"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--brandColor)] px-4 py-2 text-sm font-medium text-[var(--brandColor)] transition-colors hover:bg-[var(--brandColorLight)]"
          >
            <ShoppingBag size={16} /> Browse all tests
          </Link>
        </div>
      </SectionCard>
    </div>
  );
}