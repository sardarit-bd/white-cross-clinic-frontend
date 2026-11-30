'use client'

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { isPathAllowed } from "@/lib/demoAuth";
import { DashboardSidebar } from "@/components/modules/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/modules/dashboard/DashboardHeader";

export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (!isPathAllowed(user.role, pathname)) {
      router.replace("/dashboard");
    }
  }, [user, loading, pathname, router]);

  if (loading || !user || !isPathAllowed(user.role, pathname)) return null;

  return (
    <div
      data-role={user?.role}
      className="flex min-h-screen bg-[var(--page-bg,var(--bgLight))]"
    >
      <DashboardSidebar open={open} onClose={() => setOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader onMenuClick={() => setOpen(true)} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}