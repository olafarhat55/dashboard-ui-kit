/**
 * Main dashboard page — /dashboard
 *
 * Displays:
 *  • Stats cards row (Total Users, Revenue, Orders, Conversion Rate)
 *  • Revenue line chart + Orders bar chart
 *  • Recent transactions table + Quick actions panel
 */
import StatCard from "@/components/ui/StatCard";
import RevenueLineChart from "@/components/charts/RevenueLineChart";
import OrdersBarChart from "@/components/charts/OrdersBarChart";
import RecentTransactions from "@/components/ui/RecentTransactions";
import QuickActions from "@/components/ui/QuickActions";
import { statsData } from "@/data/mockData";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* ── Page title ───────────────────────────────────────── */}
      <div>
        <h1 className="text-[var(--text)] text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-[var(--subtext)] text-sm mt-1">
          Welcome back, Ola. Here&apos;s what&apos;s happening today.
        </p>
      </div>

      {/* ── Stats cards ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsData.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* ── Charts row ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueLineChart />
        <OrdersBarChart />
      </div>

      {/* ── Transactions + Quick actions ─────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Transactions takes 2/3 of the width on lg+ screens */}
        <div className="lg:col-span-2">
          <RecentTransactions />
        </div>
        {/* Quick actions takes 1/3 */}
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
