import {
  Users,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  LucideIcon,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ColorVariant = "primary" | "success" | "warning" | "danger";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: string;
  color: ColorVariant;
}

// ─── Maps ─────────────────────────────────────────────────────────────────────

const iconMap: Record<string, LucideIcon> = {
  Users,
  DollarSign,
  ShoppingCart,
  TrendingUp,
};

const colorMap: Record<ColorVariant, { bg: string; text: string }> = {
  primary: { bg: "bg-indigo-500/20",  text: "text-indigo-400"  },
  success: { bg: "bg-emerald-500/20", text: "text-emerald-400" },
  warning: { bg: "bg-amber-500/20",   text: "text-amber-400"   },
  danger:  { bg: "bg-red-500/20",     text: "text-red-400"     },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function StatCard({
  title,
  value,
  change,
  isPositive,
  icon,
  color,
}: StatCardProps) {
  const Icon = iconMap[icon] ?? TrendingUp;
  const { bg, text } = colorMap[color];

  return (
    <div className="group bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 flex items-start gap-4 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 cursor-default">
      {/* Icon box */}
      <div className={`p-3 rounded-xl ${bg} ${text} flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={22} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-[var(--subtext)] text-sm font-medium truncate">{title}</p>
        <p className="text-[var(--text)] text-2xl font-bold mt-1 tracking-tight">{value}</p>

        {/* Change indicator */}
        <div className="flex items-center gap-1.5 mt-2">
          {isPositive ? (
            <TrendingUp size={13} className="text-emerald-400 flex-shrink-0" />
          ) : (
            <TrendingDown size={13} className="text-red-400 flex-shrink-0" />
          )}
          <span className={`text-sm font-semibold ${isPositive ? "text-emerald-400" : "text-red-400"}`}>
            {change}
          </span>
          <span className="text-[var(--subtext)] text-xs">vs last month</span>
        </div>
      </div>
    </div>
  );
}
