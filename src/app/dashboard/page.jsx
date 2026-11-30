"use client"
import AdminDashboard from "@/components/modules/dashboard/admin/AdminDashboard";
import DoctorDashboard from "@/components/modules/dashboard/doctor/DoctorDashboard";
import NurseDashboard from "@/components/modules/dashboard/nurse/NurseDashboard";
import ReceptionistDashboard from "@/components/modules/dashboard/receptionist/ReceptionistDashboard";
import PatientHome from "@/components/modules/dashboard/patient/PatientHome";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardHome() {
  const { user } = useAuth();

  if (!user) {
    return <p>Access denied</p>;
  }

  if (user.role === "admin" || user.role === "super_admin") return <AdminDashboard />;
  if (user.role === "doctor") return <DoctorDashboard />;
  if (user.role === "nurse") return <NurseDashboard />;
  if (user.role === "receptionist") return <ReceptionistDashboard />;
  if (user.role === "patient") return <PatientHome />;

  return <p>Access denied</p>;
}