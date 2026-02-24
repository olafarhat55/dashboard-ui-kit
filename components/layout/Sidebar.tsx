"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BarChart2,
  Settings,
  ArrowLeftRight,
  FileText,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react";

// ─── Nav items definition ─────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  Icon: React.ElementType;
}

const navItems: NavItem[] = [
  { label: "Dashboard",    href: "/dashboard",              Icon: LayoutDashboard },
  { label: "Users",        href: "/dashboard/users",        Icon: Users           },
  { label: "Transactions", href: "/dashboard/transactions", Icon: ArrowLeftRight  },
  { label: "Reports",      href: "/dashboard/reports",      Icon: FileText        },
  { label: "Analytics",    href: "/dashboard/analytics",    Icon: BarChart2       },
  { label: "Settings",     href: "/dashboard/settings",     Icon: Settings        },
];

// ─── Props ────────────────────────────────────────────────────────────────────

interface SidebarProps {
  /** Controlled by parent on mobile to toggle open/closed */
  mobileOpen: boolean;
  onMobileClose: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  // Desktop collapse state (independent from mobile)
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* ── Mobile backdrop ──────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* ── Sidebar panel ────────────────────────────────────── */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-30 flex flex-col
          bg-[var(--sidebar)] border-r border-[var(--border)]
          transition-all duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:relative lg:z-auto
          ${collapsed ? "lg:w-[72px]" : "lg:w-64"}
          w-64
        `}
      >
        {/* Logo / brand */}
        <Link
          href="/dashboard"
          onClick={onMobileClose}
          className={`flex items-center gap-3 p-5 border-b border-[var(--border)] hover:opacity-80 transition-opacity duration-200 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center flex-shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          {!collapsed && (
            <span className="text-[var(--text)] font-bold text-lg tracking-tight">
              DashKit
            </span>
          )}
        </Link>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(({ label, href, Icon }) => {
            // "active" if the path matches exactly for /dashboard or starts-with for sub-pages
            const isActive =
              href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={onMobileClose}
                title={collapsed ? label : undefined}
                className={`
                  flex items-center gap-3 rounded-xl px-3 py-2.5
                  transition-all duration-200 group relative
                  ${collapsed ? "lg:justify-center lg:px-2.5" : ""}
                  ${
                    isActive
                      ? "bg-indigo-500/20 text-indigo-400"
                      : "text-[var(--subtext)] hover:bg-[var(--border)] hover:text-[var(--text)]"
                  }
                `}
              >
                {/* Active left bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-500 rounded-r-full" />
                )}

                <Icon
                  size={20}
                  className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? "text-indigo-400" : ""
                  }`}
                />

                {/* Label — hidden in collapsed desktop mode */}
                {!collapsed && (
                  <span className="text-sm font-medium truncate">{label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle — desktop only */}
        <div className="hidden lg:flex p-3 border-t border-[var(--border)]">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className={`flex items-center gap-2 w-full rounded-xl px-3 py-2.5 text-[var(--subtext)] hover:bg-[var(--border)] hover:text-[var(--text)] transition-all duration-200 ${
              collapsed ? "justify-center" : ""
            }`}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <>
                <ChevronLeft size={18} />
                <span className="text-sm font-medium">Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
