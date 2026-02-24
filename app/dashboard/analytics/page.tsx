/**
 * Analytics page — /dashboard/analytics
 *
 * Displays:
 *  • Key metric cards
 *  • Date range selector (UI only)
 *  • Monthly revenue vs target (dual-line chart)
 *  • Weekly visitors bar chart + Traffic sources donut chart
 */
import MonthlyRevenueChart from "@/components/charts/MonthlyRevenueChart";
import WeeklyVisitorsChart from "@/components/charts/WeeklyVisitorsChart";
import DonutChart from "@/components/charts/DonutChart";
import MetricCard from "@/components/ui/MetricCard";
import DateRangeSelector from "@/components/ui/DateRangeSelector";
import { analyticsData } from "@/data/mockData";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* ── Page title + Date range ───────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-[var(--text)] text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-[var(--subtext)] text-sm mt-1">
            Track performance metrics and trends.
          </p>
        </div>
        <DateRangeSelector />
      </div>

      {/* ── Key metrics cards ─────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {analyticsData.keyMetrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>

      {/* ── Monthly revenue chart (full width) ───────────────── */}
      <MonthlyRevenueChart />

      {/* ── Weekly visitors + Traffic sources ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <WeeklyVisitorsChart />
        </div>
        <div>
          <DonutChart />
        </div>
      </div>
    </div>
  );
}
