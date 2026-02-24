/**
 * Transactions page — /dashboard/transactions
 *
 * Shows the full transactions history (15 rows) with:
 *   • Search by name / email
 *   • Filter tabs: All | Completed | Pending | Failed
 *
 * "View all →" on the main dashboard navigates here.
 */
import TransactionsTable from "@/components/ui/TransactionsTable";
import { transactions } from "@/data/mockData";

export default function TransactionsPage() {
  // Compute totals server-side for the summary badges at the top
  const total     = transactions.length;
  const completed = transactions.filter((t) => t.status === "Completed").length;
  const pending   = transactions.filter((t) => t.status === "Pending").length;
  const failed    = transactions.filter((t) => t.status === "Failed").length;

  return (
    <div className="space-y-6">
      {/* ── Page title ───────────────────────────────────────── */}
      <div>
        <h1 className="text-[var(--text)] text-2xl font-bold tracking-tight">
          Transactions
        </h1>
        <p className="text-[var(--subtext)] text-sm mt-1">
          Complete history of all {total} transactions.
        </p>
      </div>

      {/* ── Summary row ──────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total",     count: total,     ring: "ring-[var(--card-border)]", text: "text-[var(--text)]"   },
          { label: "Completed", count: completed, ring: "ring-emerald-500/30",       text: "text-emerald-400"     },
          { label: "Pending",   count: pending,   ring: "ring-amber-500/30",         text: "text-amber-400"       },
          { label: "Failed",    count: failed,    ring: "ring-red-500/30",           text: "text-red-400"         },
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

      {/* ── Full transactions table ───────────────────────────── */}
      <TransactionsTable />
    </div>
  );
}
