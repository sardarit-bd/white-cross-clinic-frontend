"use client";

import { Search } from "lucide-react";

export const card =
  "rounded-xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";

export const rowStyle =
  "rounded-lg border border-[var(--borderLight)] p-3 transition-colors hover:bg-[var(--brandColorLight)]";

const tones = {
  green: "bg-green-100 text-green-800 border-green-200",
  yellow: "bg-yellow-100 text-yellow-800 border-yellow-200",
  blue: "bg-blue-100 text-blue-800 border-blue-200",
  red: "bg-red-100 text-red-800 border-red-200",
  gray: "bg-gray-100 text-gray-800 border-gray-200",
};

export function Badge({ tone = "gray", children }) {
  return (
    <span className={`shrink-0 rounded-full border px-2 py-1 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold text-[var(--textDark)]">{title}</h1>
        <p className="text-sm text-[var(--textLight)]">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

export function StatCard({ title, value, color, icon: Icon }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[var(--borderSoft)] bg-white p-4 shadow-[var(--shadowSoft)]">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
        style={{ background: color }}
      >
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-[var(--textLight)]">{title}</p>
        <p className="break-words text-xl font-extrabold text-[var(--textDark)]">{value}</p>
      </div>
    </div>
  );
}

export function FilterTabs({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
            value === option
              ? "border-[var(--brandColor)] bg-[var(--brandColorLight)] text-[var(--brandColor)]"
              : "border-[var(--borderLight)] bg-white text-[var(--textMedium)] hover:bg-[var(--bgGray)]"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder }) {
  return (
    <div className="flex items-center rounded-xl border border-[var(--borderLight)] bg-white px-4 py-2.5">
      <Search size={18} className="text-[var(--textLight)]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="ml-2 w-full text-[var(--textDark)] focus:outline-none"
      />
    </div>
  );
}