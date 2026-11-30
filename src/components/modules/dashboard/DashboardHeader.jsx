"use client";

import { Bell, LogOut, Menu, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";
import { DEMO_MODE } from "@/lib/demoAuth";
import { clearAuthCookie } from "@/app/login/authActions";

// Per-role header settings. Roles not listed get no search box and no alert badge.
// The alert counts are demo values until a backend exists.
const roleHeader = {
  nurse: { search: "Search patient or bed…", avatar: "var(--brandAccent)", alerts: 3 },
  doctor: { search: "Search patients or records…", avatar: "var(--brandColor)", alerts: 3 },
  receptionist: { search: "Search patient or booking…", avatar: "var(--brandColorDark)", alerts: 8 },
};

export function DashboardHeader({ onMenuClick }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const roleConfig = roleHeader[user?.role];

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long",
  });
  const initial = (user?.name || "U").charAt(0).toUpperCase();

  const handleLogout = async () => {
    try {
      await logout();
      if (!DEMO_MODE) await clearAuthCookie();
    } catch {
      toast.error("Logout failed. Please try again.");
      return;
    }
    router.replace("/login");
  };

  return (
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[var(--hd-border,var(--borderLight))] bg-[var(--hd-bg,var(--bgWhite))] px-4 md:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg bg-[var(--brandColor)] p-2 text-white hover:bg-[var(--brandColorDark)] md:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <p className="text-sm font-semibold text-[var(--textDark)]">
            Hi, {user?.name || "User"}
          </p>
          <p className="text-xs text-[var(--textLight)]">{today}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {roleConfig && (
          <div className="relative hidden md:block">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--textMuted)]" />
            <input
              placeholder={roleConfig.search}
              className="w-64 rounded-lg border border-[var(--borderLight)] bg-[var(--bgLight)] py-2 pl-9 pr-3 text-sm outline-none focus:border-[var(--brandColor)]"
            />
          </div>
        )}

        <button className="relative rounded-lg p-2 hover:bg-[var(--bgGray)]" aria-label="Alerts">
          <Bell size={20} className="text-[var(--textMedium)]" />
          {roleConfig?.alerts > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--brandRed)] px-1 text-[10px] font-semibold text-white">
              {roleConfig.alerts}
            </span>
          )}
        </button>

        <div className="flex items-center gap-2">
          <div
            className="grid h-9 w-9 place-items-center rounded-full text-sm font-semibold text-white"
            style={{ background: roleConfig?.avatar || "var(--brandAccent)" }}
          >
            {initial}
          </div>
          <span className="hidden text-xs font-medium capitalize text-[var(--textLight)] lg:block">
            {user?.role}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-lg border border-[var(--borderLight)] px-3 py-2 text-xs font-medium text-[var(--textMedium)] transition-colors hover:border-[var(--brandRed)] hover:text-[var(--brandRed)]"
          aria-label="Logout"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}