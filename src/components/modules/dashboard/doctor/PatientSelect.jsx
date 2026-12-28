"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, User } from "lucide-react";

const toOption = (option) =>
  typeof option === "string" ? { value: option, label: option } : option;

const initials = (label) =>
  label
    .replace(/\(.*\)/, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

function Avatar({ label }) {
  return (
    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--brandColorLight)] text-xs font-semibold text-[var(--brandColor)]">
      {initials(label)}
    </span>
  );
}

export default function PatientSelect({ id, options, value, onChange, required }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = options.map(toOption);
  const selected = items.find((item) => item.value === value);

  useEffect(() => {
    if (!open) return;
    document
      .getElementById(`${id}-option-${activeIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex, id]);

  const toggle = () => {
    setActiveIndex(Math.max(items.findIndex((item) => item.value === value), 0));
    setOpen((prev) => !prev);
  };

  const select = (item) => {
    onChange(item.value);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return toggle();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((i) => Math.min(Math.max(i + step, 0), items.length - 1));
    } else if (e.key === "Enter" && open && items[activeIndex]) {
      e.preventDefault();
      select(items[activeIndex]);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        id={id}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        onBlur={() => setOpen(false)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
        className={`flex w-full items-center gap-3 rounded-lg border bg-white px-3 py-2 text-left text-sm outline-none transition-colors focus:border-[var(--brandColor)] ${
          open ? "border-[var(--brandColor)]" : "border-[var(--borderLight)]"
        }`}
      >
        {selected ? (
          <Avatar label={selected.label} />
        ) : (
          <User size={18} className="text-[var(--textMuted)]" />
        )}
        <span
          className={`flex-1 truncate ${
            selected ? "text-[var(--textDark)]" : "text-[var(--textMuted)]"
          }`}
        >
          {selected?.label || "Select patient"}
        </span>
        <ChevronDown
          size={16}
          className={`text-[var(--textLight)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Keeps the browser's "required" check working */}
      <input
        tabIndex={-1}
        aria-hidden="true"
        required={required}
        value={value}
        onChange={() => {}}
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-px opacity-0"
      />

      {open && (
        <ul
          role="listbox"
          onMouseDown={(e) => e.preventDefault()}
          className="absolute z-10 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-[var(--borderLight)] bg-white p-1 shadow-lg"
        >
          {items.length === 0 && (
            <li className="px-3 py-4 text-center text-sm text-[var(--textLight)]">
              No patients found
            </li>
          )}
          {items.map((item, index) => (
            <li
              key={item.value}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={item.value === value}
              onClick={() => select(item)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm text-[var(--textDark)] ${
                index === activeIndex ? "bg-[var(--brandColorLight)]" : ""
              }`}
            >
              <Avatar label={item.label} />
              <span className="flex-1 truncate">{item.label}</span>
              {item.value === value && (
                <Check size={16} className="text-[var(--brandColor)]" />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}