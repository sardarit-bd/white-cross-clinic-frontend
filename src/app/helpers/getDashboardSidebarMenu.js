import {
  Home,
  Users,
  User,
  UserCheck,
  UserPlus,
  Shield,
  Search,
  CalendarCheck,
  ClipboardCheck,
  ShoppingBag,
  BarChart3,
  CreditCard,
  Receipt,
  FileText,
  BookOpen,
  Tag,
  MessageSquare,
  FolderTree,
  BriefcaseMedical,
  Inbox,
  TestTube,
  HeartPulse,
  Pill,
  ClipboardList,
} from "lucide-react";

// ================================
// PATIENT MENU
// ================================

const patientMenu = [
  { title: "Dashboard", href: "/dashboard", icon: Home },
  { title: "Appointments", href: "/dashboard/patient/appointments", icon: CalendarCheck },
  { title: "Medical Records", href: "/dashboard/patient/medical-records", icon: ClipboardList },
  { title: "Test Results", href: "/dashboard/patient/test-results", icon: TestTube },
  { title: "Prescriptions", href: "/dashboard/patient/prescriptions", icon: Pill },
  { title: "Messages", href: "/dashboard/patient/messages", icon: MessageSquare },
  { title: "Payments", href: "/dashboard/patient/payments", icon: CreditCard },
  { title: "Documents", href: "/dashboard/patient/documents", icon: FileText },
];
// ================================
// DOCTOR MENU
// ================================

const doctorMenu = [
  { title: "Dashboard", href: "/dashboard", icon: Home },

  {
    title: "Appointments",
    href: "/dashboard/doctor/appointments",
    icon: CalendarCheck,
  },

  {
    title: "My Schedule",
    href: "/dashboard/doctor/my-schedule",
    icon: BriefcaseMedical,
  },

  {
    title: "Patients",
    href: "/dashboard/doctor/patients",
    icon: Users,
  },

  {
    title: "Prescriptions",
    href: "/dashboard/doctor/prescriptions",
    icon: Pill,
  },

  // {
  //     title: "Inbox",
  //     href: "/dashboard/doctor/chat",
  //     icon: Inbox
  // },

  // {
  //     title: "Write a Post",
  //     href: "/dashboard/doctor/write-post",
  //     icon: FileText
  // },

  // {
  //     title: "My Posts",
  //     href: "/dashboard/doctor/posts",
  //     icon: BookOpen
  // },

  {
    title: "Profile",
    href: "/dashboard/doctor/profile",
    icon: User,
  },
];

// ================================
// ADMIN MENU
// ================================

const adminMenu = [
  { title: "Dashboard", href: "/dashboard", icon: Home },

  // Unified Category + Department Page
  {
    title: "Categories",
    href: "/dashboard/admin/categories",
    icon: FolderTree,
  },
  // { title: "Departments", href: "/dashboard/admin/departments", icon: BriefcaseMedical },

  // Blog System
  {
    title: "All Blog Posts",
    href: "/dashboard/admin/blog/posts",
    icon: FileText,
  },
  { title: "All Tests", href: "/dashboard/admin/tests", icon: TestTube },

  // System Features
  {
    title: "Doctor Appointments",
    href: "/dashboard/admin/appointments",
    icon: CalendarCheck,
  },
  // { title: "Test Appointments", href: "/dashboard/admin/test-appointments", icon: CalendarCheck },
  { title: "Coupons", href: "/dashboard/admin/coupons", icon: Tag },
  // { title: "Transactions", href: "/dashboard/admin/transactions", icon: ShoppingBag },

  // Live Chat Support
  {
    title: "Live Chat Support",
    href: "/dashboard/doctor/chat",
    icon: MessageSquare,
  },
  // { title: "Manage Admins", href: "/dashboard/admin/admins", icon: Shield },
];

// ================================
// EXPORT FUNCTION
// ================================

export function getDashboardSideMenu(role) {
  if (role === "admin" || role === "super_admin") return adminMenu;
  if (role === "doctor") return doctorMenu;
  if (role === "nurse") return nurseMenu;
  if (role === "receptionist") return receptionistMenu;
  return patientMenu;
}
// ================================
// NURSE MENU
// ================================

const nurseMenu = [
  { title: "Dashboard", href: "/dashboard", icon: Home },
  {
    title: "Assigned Patients",
    href: "/dashboard/nurse/patients",
    icon: Users,
  },
  { title: "Vitals", href: "/dashboard/nurse/vitals", icon: HeartPulse },
  {
    title: "Medication Tasks",
    href: "/dashboard/nurse/medications",
    icon: Pill,
  },
  {
    title: "Care Plans",
    href: "/dashboard/nurse/care-plans",
    icon: ClipboardList,
  },
  { title: "Messages", href: "/dashboard/nurse/messages", icon: MessageSquare },
];


// ================================
// RECEPTIONIST MENU
// ================================

const receptionistMenu = [
  { title: "Dashboard", href: "/dashboard", icon: Home },
  { title: "Registration", href: "/dashboard/receptionist/registration", icon: UserPlus },
  { title: "Bookings", href: "/dashboard/receptionist/bookings", icon: CalendarCheck },
  { title: "Check-In", href: "/dashboard/receptionist/check-in", icon: ClipboardCheck },
  { title: "Billing", href: "/dashboard/receptionist/billing", icon: Receipt },
  { title: "Payments", href: "/dashboard/receptionist/payments", icon: CreditCard },
];

