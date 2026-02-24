"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  FileText,
  Download,
  BarChart2,
  UserPlus,
  Settings,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Toast from "./Toast";
import NewProjectModal from "./NewProjectModal";
import { transactions } from "@/data/mockData";

// ─── Action definitions ───────────────────────────────────────────────────────

type ActionType = "toast" | "navigate" | "modal" | "export";

interface QuickAction {
  label: string;
  Icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  action: ActionType;
  /** Used when action === "navigate" */
  href?: string;
  /** Used when action === "toast" */
  toastMsg?: string;
}

const actions: QuickAction[] = [
  {
    label: "New Report",
    Icon: FileText,
    iconColor: "text-indigo-400",
    iconBg: "bg-indigo-500/20",
    action: "navigate",
    href: "/dashboard/reports",
  },
  {
    label: "Add User",
    Icon: UserPlus,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/20",
    action: "navigate",
    href: "/dashboard/users",
  },
  {
    label: "Export Data",
    Icon: Download,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/20",
    action: "export",
  },
  {
    label: "Analytics",
    Icon: BarChart2,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/20",
    action: "navigate",
    href: "/dashboard/analytics",
  },
  {
    label: "New Project",
    Icon: Plus,
    iconColor: "text-indigo-400",
    iconBg: "bg-indigo-500/20",
    action: "modal",
  },
  {
    label: "Settings",
    Icon: Settings,
    iconColor: "text-[var(--subtext)]",
    iconBg: "bg-slate-500/20",
    action: "navigate",
    href: "/dashboard/settings",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function QuickActions() {
  const router = useRouter();

  // Toast state
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);

  const showToast = useCallback((msg: string) => {
    // Reset then re-show so animation replays even if already visible.
    setToastVisible(false);
    setToastMessage(msg);
    setTimeout(() => setToastVisible(true), 50);
  }, []);

  const handleExportData = () => {
    const headers = ['Name', 'Email', 'Amount', 'Status', 'Date'];
    const rows = transactions.map(t => [
      t.name, t.email, t.amount, t.status, t.date
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'dashboard_export.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClick = (item: QuickAction) => {
    if (item.action === "navigate" && item.href) {
      router.push(item.href);
    } else if (item.action === "toast" && item.toastMsg) {
      showToast(item.toastMsg);
    } else if (item.action === "modal") {
      setModalOpen(true);
    } else if (item.action === "export") {
      handleExportData();
    }
  };

  const handleProjectCreate = (name: string) => {
    showToast(`Project "${name}" created successfully! ✅`);
  };

  return (
    <>
      {/* ── Card ──────────────────────────────────────────────── */}
      <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5 h-full">
        <h2 className="text-[var(--text)] font-semibold text-base mb-4">Quick Actions</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
          {actions.map((item) => (
            <button
              key={item.label}
              onClick={() => handleClick(item)}
              className="flex flex-col items-center gap-2.5 p-3.5 rounded-xl hover:bg-[var(--card-border)] active:scale-95 transition-all duration-200 group"
            >
              <div
                className={`w-10 h-10 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}
              >
                <item.Icon size={18} />
              </div>
              <span className="text-[var(--subtext)] text-xs font-medium group-hover:text-[var(--text)] transition-colors duration-200 text-center leading-tight">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Toast ─────────────────────────────────────────────── */}
      <Toast
        message={toastMessage}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />

      {/* ── New Project modal ─────────────────────────────────── */}
      <NewProjectModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleProjectCreate}
      />
    </>
  );
}
