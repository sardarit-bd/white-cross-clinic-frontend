"use client";

import { useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

const WEEK_DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const FORMAT = "YYYY-MM-DD";

const getMonthDays = (month) => {
  const first = month.startOf("month");
  const start = first.subtract((first.day() + 6) % 7, "day");
  return Array.from({ length: 42 }, (_, index) => start.add(index, "day"));
};

export default function DatePicker({ value, onChange, placeholder = "Select date" }) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => dayjs());
  const ref = useRef(null);
  const today = dayjs().format(FORMAT);

  useEffect(() => {
    if (!open) return;
    const handlePointer = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const toggle = () => {
    if (!open) setMonth(value ? dayjs(value) : dayjs());
    setOpen(!open);
  };

  const select = (date) => {
    onChange(date);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex min-w-44 items-center justify-between gap-3 rounded-xl border border-[var(--borderLight)] bg-white px-4 py-2 text-sm text-[var(--textDark)] hover:border-[var(--brandColor)]"
      >
        {value ? dayjs(value).format("D MMM YYYY") : placeholder}
        <Calendar size={16} className="text-[var(--brandColor)]" />
      </button>

      {open && (
        <div className="absolute left-0 z-30 mt-2 w-72 rounded-2xl border border-[var(--borderSoft)] bg-white p-4 shadow-[var(--shadowHover)] md:left-auto md:right-0">
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMonth(month.subtract(1, "month"))}
              aria-label="Previous month"
              className="rounded-lg p-1.5 hover:bg-[var(--brandColorLight)]"
            >
              <ChevronLeft size={18} />
            </button>
            <p className="text-sm font-semibold text-[var(--textDark)]">
              {month.format("MMMM YYYY")}
            </p>
            <button
              type="button"
              onClick={() => setMonth(month.add(1, "month"))}
              aria-label="Next month"
              className="rounded-lg p-1.5 hover:bg-[var(--brandColorLight)]"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEK_DAYS.map((day) => (
              <span key={day} className="py-1 text-xs font-medium text-[var(--textMuted)]">
                {day}
              </span>
            ))}
            {getMonthDays(month).map((date) => {
              const key = date.format(FORMAT);
              const selected = key === value;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => select(key)}
                  aria-label={date.format("D MMMM YYYY")}
                  aria-pressed={selected}
                  className={`h-8 rounded-lg text-sm ${
                    selected
                      ? "bg-[var(--brandColor)] font-semibold text-white"
                      : date.month() === month.month()
                        ? "text-[var(--textDark)] hover:bg-[var(--brandColorLight)]"
                        : "text-[var(--textMuted)] hover:bg-[var(--brandColorLight)]"
                  } ${key === today && !selected ? "border border-[var(--brandColor)]" : ""}`}
                >
                  {date.date()}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex justify-between border-t border-[var(--borderLight)] pt-3 text-sm font-medium text-[var(--brandColor)]">
            <button type="button" onClick={() => select("")}>Clear</button>
            <button type="button" onClick={() => select(today)}>Today</button>
          </div>
        </div>
      )}
    </div>
  );
}