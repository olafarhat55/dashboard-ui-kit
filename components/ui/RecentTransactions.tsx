import Link from "next/link";
import Badge from "./Badge";
import { transactions } from "@/data/mockData";

export default function RecentTransactions() {
  // Show only the 5 most recent entries; the full list lives at /dashboard/transactions
  const recent = transactions.slice(0, 5);

  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-[var(--text)] font-semibold text-base">Recent Transactions</h2>
          <p className="text-[var(--subtext)] text-xs mt-0.5">Last 5 transactions</p>
        </div>
        <Link
          href="/dashboard/transactions"
          className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors font-medium"
        >
          View all →
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--card-border)]">
              <th className="text-left text-[var(--subtext)] text-xs font-semibold tracking-wider pb-3 uppercase">
                Name
              </th>
              <th className="text-left text-[var(--subtext)] text-xs font-semibold tracking-wider pb-3 uppercase">
                Amount
              </th>
              <th className="text-left text-[var(--subtext)] text-xs font-semibold tracking-wider pb-3 uppercase">
                Status
              </th>
              <th className="text-left text-[var(--subtext)] text-xs font-semibold tracking-wider pb-3 uppercase hidden sm:table-cell">
                Date
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--card-border)]">
            {recent.map((tx) => (
              <tr
                key={tx.id}
                className="hover:bg-[var(--card-border)]/30 transition-colors duration-150"
              >
                {/* Name + avatar */}
                <td className="py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {tx.avatar}
                    </div>
                    <div>
                      <p className="text-[var(--text)] text-sm font-medium leading-tight">
                        {tx.name}
                      </p>
                      <p className="text-[var(--subtext)] text-xs hidden sm:block">
                        {tx.email}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Amount */}
                <td className="py-3.5">
                  <span className="text-[var(--text)] text-sm font-semibold">
                    {tx.amount}
                  </span>
                </td>

                {/* Status badge */}
                <td className="py-3.5">
                  <Badge status={tx.status} />
                </td>

                {/* Date */}
                <td className="py-3.5 hidden sm:table-cell">
                  <span className="text-[var(--subtext)] text-sm">{tx.date}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
