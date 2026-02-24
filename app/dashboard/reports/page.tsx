/**
 * Reports page — /dashboard/reports
 *
 * Displays a list of generated reports with:
 *   • "Generate New Report" button — adds a Processing row, auto-transitions
 *     to Ready after 3 s and shows a toast
 *   • Table columns: Report Name, Type, Created Date, Status, Download
 *   • Download button shows a toast "Downloading report…"
 *
 * Reached via "New Report" Quick Action on the main dashboard.
 */
import ReportsTable from "@/components/ui/ReportsTable";
import { reportsData } from "@/data/mockData";

export default function ReportsPage() {
  const ready      = reportsData.filter((r) => r.status === "Ready").length;
  const processing = reportsData.filter((r) => r.status === "Processing").length;
  const failed     = reportsData.filter((r) => r.status === "Failed").length;

  return (
    <div className="space-y-6">
      {/* ── Page title ───────────────────────────────────────── */}
      <div>
        <h1 className="text-[var(--text)] text-2xl font-bold tracking-tight">Reports</h1>
        <p className="text-[var(--subtext)] text-sm mt-1">
          Generate and download your business reports.
        </p>
      </div>

      {/* ── Summary cards ────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Ready",      count: ready,      ring: "ring-emerald-500/30", text: "text-emerald-400" },
          { label: "Processing", count: processing, ring: "ring-amber-500/30",   text: "text-amber-400"   },
          { label: "Failed",     count: failed,     ring: "ring-red-500/30",     text: "text-red-400"     },
        ].map(({ label, count, ring, text }) => (
          <div
            key={label}
            className={`bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4 ring-1 ${ring}`}
          >
            <p className="text-[var(--subtext)] text-xs font-medium">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${text}`}>{count}</p>
          </div>
        ))}
      </div>

      {/* ── Reports table (client component) ─────────────────── */}
      <ReportsTable />
    </div>
  );
}
