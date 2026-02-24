"use client";

import { useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";

// ─── Preset ranges ────────────────────────────────────────────────────────────

const RANGES = ["Last 7 days", "Last 30 days", "Last 3 months", "Last year"] as const;

type Range = (typeof RANGES)[number];

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * UI-only date range picker.
 * Displays a dropdown with preset options — no actual data filtering.
 */
export default function DateRangeSelector() {
  const [selected, setSelected] = useState<Range>("Last 30 days");
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 bg-[var(--card)] border border-[var(--card-border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text)] hover:border-indigo-500/50 transition-all duration-200"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Calendar size={15} className="text-[var(--subtext)]" />
        <span>{selected}</span>
        <ChevronDown
          size={14}
          className={`text-[var(--subtext)] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <>
          {/* Click-away */}
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-44 bg-[var(--card)] border border-[var(--card-border)] rounded-xl shadow-2xl z-20 overflow-hidden">
            {RANGES.map((range) => (
              <button
                key={range}
                onClick={() => {
                  setSelected(range);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors duration-150 ${
                  selected === range
                    ? "bg-indigo-500/20 text-indigo-400"
                    : "text-[var(--text)] hover:bg-[var(--card-border)] hover:text-[var(--text)]"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
