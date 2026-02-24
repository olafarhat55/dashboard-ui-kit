"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Search, Menu, X, User, LogOut, ChevronDown } from "lucide-react";
import { useUser } from "@/context/UserContext";

// ─── Props ────────────────────────────────────────────────────────────────────

interface NavbarProps {
  onMenuClick: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Navbar({ onMenuClick }: NavbarProps) {
  const [notifOpen, setNotifOpen]     = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { name, avatar } = useUser();
  const router           = useRouter();
  const userMenuRef      = useRef<HTMLDivElement>(null);

  // Close user menu on outside click
  useEffect(() => {
    if (!userMenuOpen) return;
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [userMenuOpen]);

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <header className="h-16 bg-[var(--sidebar)] border-b border-[var(--border)] flex items-center px-4 lg:px-6 gap-4 flex-shrink-0 z-10 relative">
        {/* ── Hamburger (mobile only) ───────────────────────────── */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-[var(--subtext)] hover:text-[var(--text)] hover:bg-[var(--border)] transition-all duration-200"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        {/* ── Search bar ───────────────────────────────────────── */}
        <div className="relative flex-1 max-w-xs hidden sm:block">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--subtext)] pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search…"
            className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-xl pl-9 pr-4 py-2 text-sm text-[var(--text)] placeholder-[var(--subtext)] focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* ── Right side ───────────────────────────────────────── */}
        <div className="ml-auto flex items-center gap-2">
          {/* Notification bell */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen((o) => !o)}
              className="relative p-2 rounded-xl text-[var(--subtext)] hover:text-[var(--text)] hover:bg-[var(--border)] transition-all duration-200"
              aria-label="Notifications"
            >
              <Bell size={20} />
              {/* Unread dot */}
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-[var(--sidebar)]" />
            </button>

            {/* Notification dropdown */}
            {notifOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setNotifOpen(false)}
                />
                <div className="absolute right-0 top-12 w-72 bg-[var(--sidebar)] border border-[var(--border)] rounded-xl shadow-2xl z-20 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
                    <span className="text-[var(--text)] font-semibold text-sm">Notifications</span>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-[var(--subtext)] hover:text-[var(--text)] transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  {[
                    { title: "New user registered",   time: "2 min ago", dot: "bg-indigo-500"  },
                    { title: "Revenue milestone hit",  time: "1 hr ago",  dot: "bg-emerald-500" },
                    { title: "Server CPU at 82%",      time: "3 hrs ago", dot: "bg-amber-500"  },
                  ].map((n) => (
                    <div
                      key={n.title}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-[var(--border)]/50 transition-colors cursor-pointer border-b border-[var(--border)]/50 last:border-0"
                    >
                      <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.dot}`} />
                      <div>
                        <p className="text-[var(--text)] text-sm leading-snug">{n.title}</p>
                        <p className="text-[var(--subtext)] text-xs mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── User avatar + dropdown ──────────────────────────── */}
          <div
            ref={userMenuRef}
            className="relative flex items-center gap-2.5 pl-2 ml-1 border-l border-[var(--border)]"
          >
            {/* Trigger */}
            <button
              onClick={() => setUserMenuOpen((o) => !o)}
              className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 hover:bg-[var(--border)] transition-all duration-200 group"
              aria-haspopup="true"
              aria-expanded={userMenuOpen}
            >
              {avatar ? (
                <img
                  src={avatar}
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-2 ring-indigo-500/50"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white select-none flex-shrink-0">
                  OL
                </div>
              )}
              <div className="hidden sm:block text-left">
                <p className="text-[var(--text)] text-sm font-medium leading-none">{name}</p>
                <p className="text-[var(--subtext)] text-xs mt-0.5">Admin</p>
              </div>
              <ChevronDown
                size={14}
                className={`hidden sm:block text-[var(--subtext)] transition-transform duration-200 ${
                  userMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown panel */}
            {userMenuOpen && (
              <div
                className="animate-dropdown absolute right-0 top-[calc(100%+8px)] w-48 bg-[var(--card)] border border-[var(--card-border)] rounded-xl shadow-2xl z-30 overflow-hidden py-1"
              >
                {/* Profile */}
                <Link
                  href="/dashboard/settings"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--text)] hover:bg-[var(--border)] transition-colors"
                >
                  <User size={15} className="text-[var(--subtext)]" />
                  Profile
                </Link>

                {/* Divider */}
                <div className="my-1 border-t border-[var(--card-border)]" />

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
  );
}
