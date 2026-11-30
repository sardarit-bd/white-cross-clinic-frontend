export const card =
  "rounded-xl border border-[var(--borderSoft)] bg-white shadow-[var(--shadowSoft)]";

export const inputClass =
  "w-full rounded-lg border border-[var(--borderLight)] bg-[var(--bgLight)] px-3 py-2 text-sm text-[var(--textDark)] outline-none focus:border-[var(--brandColor)]";

export const primaryBtn =
  "rounded-lg bg-[var(--brandAccent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--btnAccentHover)]";

export const outlineBtn =
  "rounded-lg border border-[var(--borderLight)] px-3 py-1.5 text-xs font-medium text-[var(--textMedium)] transition-colors hover:border-[var(--brandColor)] hover:text-[var(--brandColor)]";

const tones = {
  green: "bg-green-100 text-green-800 border-green-200",
  yellow: "bg-yellow-100 text-yellow-800 border-yellow-200",
  red: "bg-red-100 text-red-800 border-red-200",
  blue: "bg-blue-100 text-blue-800 border-blue-200",
  gray: "bg-gray-100 text-gray-700 border-gray-200",
};

const statusTone = {
  Scheduled: "blue",
  Confirmed: "blue",
  "Checked In": "green",
  Completed: "gray",
  Cancelled: "red",
  Waiting: "yellow",
  "With Doctor": "blue",
  Paid: "green",
  Unpaid: "yellow",
  Pending: "yellow",
  Overdue: "red",
  Refunded: "gray",
};

export function StatusBadge({ status }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full border px-2 py-1 text-xs font-medium ${tones[statusTone[status] || "gray"]}`}
    >
      {status}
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

export function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[var(--borderSoft)] bg-white p-4 shadow-[var(--shadowSoft)]">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
        style={{ background: color }}
      >
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs text-[var(--textLight)]">{title}</p>
        <p className="text-2xl font-extrabold text-[var(--textDark)]">{value}</p>
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-[var(--textLight)]">{label}</label>
      {children}
    </div>
  );
}