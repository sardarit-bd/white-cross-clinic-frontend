"use client";

import Link from "next/link";
import { Clock } from "lucide-react";

export default function TestCard({
  title,
  slug,
  price,
  extraFee,
  turnaround,
  currency = "£",
}) {
  const hasPrice = price !== undefined && price !== null && price !== "";
  const hasExtraFee =
    extraFee !== undefined && extraFee !== null && extraFee !== "";
  const turnaroundText =
    typeof turnaround === "string" ? turnaround.trim() : turnaround;
  const hasTurnaround = Boolean(turnaroundText);

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-(--borderLight) bg-white p-6 hadow-(--shadowCard) transition-shadow duration-300 hover:shadow-(--shadowHover)">
      <div>
        <h3 className="text-lg font-bold leading-snug text-(--textDark) md:text-xl">
          {title}
        </h3>

        {hasTurnaround && (
          <p className="mt-2 flex items-center gap-1 text-xs text-(--textMuted)">
            <Clock size={12} />
            Results in {turnaroundText}
          </p>
        )}

        {hasPrice && (
          <p className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-(--textDark)">
              {currency}
              {price}
            </span>
            {hasExtraFee && (
              <span className="text-sm font-medium text-(--textMuted)">
                + {currency}
                {extraFee}
              </span>
            )}
          </p>
        )}
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          href={`/book-test?test=${slug}`}
          className="flex-1 rounded-lg bg-(--brandColor) py-3 text-center text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-(--brandColorDark)"
        >
          Book Now
        </Link>

        <Link
          href={`/test/test-a-z/${slug}`}
          className="flex-1 rounded-lg border border-(--borderLight) bg-white py-3 text-center text-xs font-bold uppercase tracking-wide text-(--brandColor) transition-colors hover:bg-(--brandColorLight)"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
