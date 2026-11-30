"use client";

import Link from "next/link";
import {
  CalendarCheck,
  TestTube,
  FileText,
  FolderTree,
  Tag,
  MessageSquare,
  FilePlus2,
  PlusCircle,
} from "lucide-react";

const stats = [
  { title: "Total Appointments", value: 248, color: "var(--brandColor)", icon: CalendarCheck },
  { title: "Active Tests", value: 132, color: "var(--brandAccent)", icon: TestTube },
  { title: "Blog Posts", value: 46, color: "var(--brandColorDark)", icon: FileText },
  { title: "Categories", value: 18, color: "#f59e0b", icon: FolderTree },
  { title: "Active Coupons", value: 7, color: "var(--brandRed)", icon: Tag },
  { title: "Open Chats", value: 5, color: "var(--brandColor)", icon: MessageSquare },
];

const quickActions = [
  { title: "Add Test", href: "/dashboard/admin/tests", icon: TestTube },
  { title: "Write Blog Post", href: "/dashboard/admin/blog/posts", icon: FilePlus2 },
  { title: "Add Category", href: "/dashboard/admin/categories", icon: FolderTree },
  { title: "Create Coupon", href: "/dashboard/admin/coupons", icon: Tag },
  { title: "View Appointments", href: "/dashboard/admin/appointments", icon: CalendarCheck },
  { title: "Live Chat", href: "/dashboard/doctor/chat", icon: MessageSquare },
];

const recentAppointments = [
  { id: 1, patient: "Sarah Johnson", doctor: "Dr. Michael Carter", date: "Today, 09:30 AM", status: "Confirmed" },
  { id: 2, patient: "David Lee", doctor: "Dr. Anna Smith", date: "Today, 10:00 AM", status: "Pending" },
  { id: 3, patient: "Maria Gomez", doctor: "Dr. Michael Carter", date: "Today, 11:15 AM", status: "Completed" },
  { id: 4, patient: "James Wilson", doctor: "Dr. Priya Nair", date: "Tomorrow, 09:00 AM", status: "Pending" },
  { id: 5, patient: "Emily Brown", doctor: "Dr. Anna Smith", date: "Tomorrow, 02:30 PM", status: "Cancelled" },
];

const topTests = [
  { id: 1, title: "General Well Person Profile", category: "Profiles", bookings: 64, price: "£89.00" },
  { id: 2, title: "Vitamin Profile 1", category: "Vitamins", bookings: 48, price: "£59.00" },
  { id: 3, title: "Lipid Profile (Self-Collect)", category: "Cardiovascular", bookings: 41, price: "£45.00" },
  { id: 4, title: "Hepatitis A, B & C Profile", category: "Infection", bookings: 33, price: "£120.00" },
];

const coupons = [
  { id: 1, code: "WELCOME10", discount: "10% off", status: "Active" },
  { id: 2, code: "WINTERCARE", discount: "£15 off", status: "Active" },
  { id: 3, code: "FAMILY20", discount: "20% off", status: "Expired" },
];

const recentPosts = [
  { id: 1, title: "Heart health: simple habits that matter", author: "Dr. Michael Carter", date: "2 days ago" },
  { id: 2, title: "Understanding your blood test results", author: "Dr. Anna Smith", date: "5 days ago" },
  { id: 3, title: "Supporting children's mental wellbeing", author: "Dr. Priya Nair", date: "1 week ago" },
];

const statusStyle = {
  Confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Completed: "bg-green-100 text-green-800 border-green-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
  Active: "bg-green-100 text-green-800 border-green-200",
  Expired: "bg-gray-100 text-gray-700 border-gray-200",
};

const card =
  "rounded-xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";

function Badge({ status }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full border px-2 py-1 text-xs font-medium ${
        statusStyle[status] || statusStyle.Expired
      }`}
    >
      {status}
    </span>
  );
}

function SectionHeader({ title, href, linkLabel }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="font-semibold text-[var(--textDark)]">{title}</h2>
      {href && (
        <Link href={href} className="text-sm font-medium text-[var(--brandColor)] hover:underline">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--textDark)]">Admin Dashboard</h1>
          <p className="text-sm text-[var(--textLight)]">
            Clinic overview: appointments, tests, content and offers
          </p>
        </div>
        <Link
          href="/dashboard/admin/tests"
          className="flex items-center gap-2 rounded-lg bg-[var(--brandAccent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--btnAccentHover)]"
        >
          <PlusCircle size={16} />
          Add test
        </Link>
      </div>

      {/* Overview */}
      <section>
        <h2 className="mb-3 font-semibold text-[var(--textDark)]">Overview</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="flex items-center gap-4 rounded-2xl border border-[var(--borderSoft)] bg-white p-4 shadow-[var(--shadowSoft)]"
              >
                <div
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                  style={{ background: stat.color }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs text-[var(--textLight)]">{stat.title}</p>
                  <p className="text-2xl font-extrabold text-[var(--textDark)]">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Actions */}
      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-semibold text-[var(--textDark)]">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                href={action.href}
                className="flex flex-col items-center gap-2 rounded-xl border border-[var(--borderLight)] px-3 py-4 text-center text-sm font-medium transition-colors hover:bg-[var(--brandColorLight)] hover:text-[var(--brandColor)]"
              >
                <Icon size={20} />
                <span>{action.title}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Appointments (left) + Coupons and Posts (right) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className={`${card} p-5 xl:col-span-2`}>
          <SectionHeader
            title="Recent Doctor Appointments"
            href="/dashboard/admin/appointments"
            linkLabel="View all"
          />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                  <th className="py-2 pr-3 font-medium">Patient</th>
                  <th className="py-2 pr-3 font-medium">Doctor</th>
                  <th className="py-2 pr-3 font-medium">When</th>
                  <th className="py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-[var(--borderLight)] transition-colors last:border-0 hover:bg-[var(--brandColorLight)]"
                  >
                    <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{a.patient}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{a.doctor}</td>
                    <td className="py-3 pr-3 text-[var(--textLight)]">{a.date}</td>
                    <td className="py-3">
                      <Badge status={a.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-6">
          <section className={`${card} p-5`}>
            <SectionHeader title="Coupons" href="/dashboard/admin/coupons" linkLabel="Manage" />
            <div className="space-y-3">
              {coupons.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--borderLight)] p-3 transition-colors hover:bg-[var(--brandColorLight)]"
                >
                  <div>
                    <p className="font-medium text-[var(--textDark)]">{c.code}</p>
                    <p className="text-sm text-[var(--textLight)]">{c.discount}</p>
                  </div>
                  <Badge status={c.status} />
                </div>
              ))}
            </div>
          </section>

          <section className={`${card} p-5`}>
            <SectionHeader title="Recent Blog Posts" href="/dashboard/admin/blog/posts" linkLabel="All posts" />
            <div className="space-y-3">
              {recentPosts.map((p) => (
                <div
                  key={p.id}
                  className="rounded-lg border border-[var(--borderLight)] p-3 transition-colors hover:bg-[var(--brandColorLight)]"
                >
                  <p className="text-sm font-medium text-[var(--textDark)]">{p.title}</p>
                  <p className="mt-1 text-xs text-[var(--textLight)]">
                    {p.author} · {p.date}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Tests overview */}
      <section className={`${card} p-5`}>
        <SectionHeader title="Most Booked Tests" href="/dashboard/admin/tests" linkLabel="Manage tests" />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--borderLight)] text-[var(--textLight)]">
                <th className="py-2 pr-3 font-medium">Test</th>
                <th className="py-2 pr-3 font-medium">Category</th>
                <th className="py-2 pr-3 font-medium">Bookings</th>
                <th className="py-2 font-medium">Price</th>
              </tr>
            </thead>
            <tbody>
              {topTests.map((t) => (
                <tr
                  key={t.id}
                  className="border-b border-[var(--borderLight)] transition-colors last:border-0 hover:bg-[var(--brandColorLight)]"
                >
                  <td className="py-3 pr-3 font-medium text-[var(--textDark)]">{t.title}</td>
                  <td className="py-3 pr-3 text-[var(--textLight)]">{t.category}</td>
                  <td className="py-3 pr-3 text-[var(--textLight)]">{t.bookings}</td>
                  <td className="py-3 text-[var(--textDark)]">{t.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}