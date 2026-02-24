"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import Badge from "./Badge";
import { transactions } from "@/data/mockData";
import type { Transaction } from "@/data/mockData";

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUS_FILTERS = ["All", "Completed", "Pending", "Failed"] as const;
type StatusFilter = (typeof STATUS_FILTERS)[number];

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Full transactions table with search (name / email) and status filter.
 * Displays all rows from mockData — no pagination needed at this scale.
 */
export default function TransactionsTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

  const filtered = useMemo<Transaction[]>(() => {
    const q = search.toLowerCase();
    return transactions.filter((tx) => {
      const matchesSearch =
        tx.name.toLowerCase().includes(q) || tx.email.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "All" || tx.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  // Summary counts for the filter tabs
  const counts = useMemo(
    () => ({
      All: transactions.length,
      Completed: transactions.filter((t) => t.status === "Completed").length,
      Pending:   transactions.filter((t) => t.status === "Pending").length,
      Failed:    transactions.filter((t) => t.status === "Failed").length,
    }),
    []
  );

  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5">
      {/* ── Header + controls ─────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-5">
        <div>
          <p className="text-[var(--subtext)] text-sm mt-0.5">
            {filtered.length} transaction{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 lg:ml-auto">
          {/* Search */}
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--subtext)] pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64 bg-[var(--bg)] border border-[var(--card-border)] rounded-lg pl-8 pr-4 py-2 text-sm text-[var(--text)] placeholder-[var(--subtext)] focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Status filter tabs */}
          <div className="flex gap-1 flex-wrap">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  statusFilter === status
                    ? "bg-indigo-500 text-white shadow shadow-indigo-500/30"
                    : "bg-[var(--card-border)] text-[var(--subtext)] hover:text-[var(--text)]"
                }`}
              >
                {status}
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    statusFilter === status
                      ? "bg-white/20 text-white"
                      : "bg-[var(--bg)] text-[var(--subtext)]"
                  }`}
                >
                  {counts[status]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Table ─────────────────────────────────────────────── */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--card-border)]">
              {["ID", "Name", "Email", "Amount", "Status", "Date"].map(
                (h, i) => (
                  <th
                    key={h}
                    className={`text-left text-[var(--subtext)] text-xs font-semibold tracking-wider pb-3 uppercase ${
                      i === 0
                        ? "hidden sm:table-cell"
                        : i === 2
                        ? "hidden md:table-cell"
                        : ""
                    }`}
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--card-border)]">
            {filtered.length > 0 ? (
              filtered.map((tx) => (
                <tr
                  key={tx.id}
                  className="hover:bg-[var(--card-border)]/30 transition-colors duration-150"
                >
                  {/* ID */}
                  <td className="py-3.5 hidden sm:table-cell">
                    <span className="text-[var(--subtext)] text-xs font-mono">
                      {tx.id}
                    </span>
                  </td>

                  {/* Name + avatar */}
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                        {tx.avatar}
                      </div>
                      <span className="text-[var(--text)] text-sm font-medium">
                        {tx.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3.5 hidden md:table-cell">
                    <span className="text-[var(--subtext)] text-sm">{tx.email}</span>
                  </td>

                  {/* Amount */}
                  <td className="py-3.5">
                    <span className="text-[var(--text)] text-sm font-semibold">
                      {tx.amount}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3.5">
                    <Badge status={tx.status} />
                  </td>

                  {/* Date */}
                  <td className="py-3.5">
                    <span className="text-[var(--subtext)] text-sm">{tx.date}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-12 text-center">
                  <p className="text-[var(--subtext)] text-sm">
                    No transactions match your search.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
