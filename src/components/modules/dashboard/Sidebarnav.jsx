"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarNav({ items = [], onNavigate }) {
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <nav className="flex-1 space-y-1 overflow-y-auto p-3">
      {items.map(({ title, href, icon: Icon }) => {
        const active = isActive(href);
        return (
          <Link
            key={title}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg border-l-4 px-3 py-2.5 text-sm transition-colors ${
              active
                ? "border-[var(--sb-active-bar,var(--brandColor))] bg-[var(--sb-active-bg,var(--brandColorLight))] font-medium text-[var(--sb-text-active,var(--brandColor))]"
                : "border-transparent hover:bg-[var(--sb-bg-hover,var(--bgGray))]"
            }`}
          >
            {Icon && <Icon size={18} />}
            {title}
          </Link>
        );
      })}
    </nav>
  );
}