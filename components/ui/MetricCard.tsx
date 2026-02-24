import { TrendingUp, TrendingDown } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Compact metric card used on the Analytics page.
 * Shows a key figure, its label, and a percentage change indicator.
 */
export default function MetricCard({
  title,
  value,
  change,
  isPositive,
}: MetricCardProps) {
  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 cursor-default">
      <p className="text-[var(--subtext)] text-sm font-medium">{title}</p>
      <p className="text-[var(--text)] text-3xl font-bold mt-2 tracking-tight">{value}</p>

      <div className="flex items-center gap-1.5 mt-3">
        {isPositive ? (
          <TrendingUp size={13} className="text-emerald-400 flex-shrink-0" />
        ) : (
          <TrendingDown size={13} className="text-red-400 flex-shrink-0" />
        )}
        <span
          className={`text-sm font-semibold ${
            isPositive ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {change}
        </span>
        <span className="text-[var(--subtext)] text-xs">vs last period</span>
      </div>
    </div>
  );
}
