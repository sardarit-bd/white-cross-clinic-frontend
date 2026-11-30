"use client";

import { ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import SidebarNav from "./Sidebarnav";
import { getDashboardSideMenu } from "@/app/helpers/getDashboardSidebarMenu";

function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label="White Cross Clinic home">
      <Image
        src="/logos/navLogo.png"
        width={48}
        height={48}
        alt="White Cross Clinic"
        className="h-12 w-12 object-contain"
        priority
      />
    </Link>
  );
}

function BackToSite({ onNavigate }) {
  return (
    <div className="border-t border-[var(--sb-border,var(--borderLight))] p-3">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--brandColor)] bg-white px-4 py-2.5 text-sm font-medium text-[var(--brandColor)] shadow-[var(--shadowSoft)] transition-colors hover:bg-[var(--brandColorLight)]"
      >
        <ArrowLeft size={16} />
        Back to website
      </Link>
    </div>
  );
}

export function DashboardSidebar({ open, onClose }) {
  const { user } = useAuth();
  const items = getDashboardSideMenu(user?.role);

  const shell =
    "flex flex-col bg-[var(--sb-bg,var(--bgWhite))] text-[var(--sb-text,var(--textDark))] border-r border-[var(--sb-border,var(--borderLight))]";

  return (
    <>
      {/* Desktop */}
      <aside className={`${shell} hidden md:flex sticky top-0 h-screen w-[250px] shrink-0`}>
        <div className="flex h-16 items-center border-b border-[var(--sb-border,var(--borderLight))] px-5">
          <Logo />
        </div>
        <SidebarNav items={items} onNavigate={onClose} />
        <BackToSite onNavigate={onClose} />
      </aside>

      {/* Mobile overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/40 transition-opacity duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Mobile drawer */}
      <aside
        className={`${shell} fixed left-0 top-0 z-40 h-full w-64 transform transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[var(--sb-border,var(--borderLight))] px-4">
          <Logo />
          <button onClick={onClose} aria-label="Close menu"><X size={24} /></button>
        </div>
        <SidebarNav items={items} onNavigate={onClose} />
        <BackToSite onNavigate={onClose} />
      </aside>
    </>
  );
}