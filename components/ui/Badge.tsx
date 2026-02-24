// Reusable status badge with color-coded variants

type BadgeStatus = "Completed" | "Pending" | "Failed" | "Active" | "Inactive";

interface BadgeProps {
  status: BadgeStatus;
}

const badgeStyles: Record<BadgeStatus, string> = {
  Completed: "bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30",
  Active:    "bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30",
  Pending:   "bg-amber-500/20  text-amber-400  ring-1 ring-amber-500/30",
  Failed:    "bg-red-500/20    text-red-400    ring-1 ring-red-500/30",
  Inactive:  "bg-slate-500/20  text-slate-400  ring-1 ring-slate-500/30",
};

export default function Badge({ status }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${badgeStyles[status]}`}
    >
      {/* Status dot */}
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
