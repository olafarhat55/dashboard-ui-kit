"use client";

/**
 * Settings page — /dashboard/settings
 *
 * Sections:
 *   1. Profile      — editable fields + Save with toast
 *   2. Preferences  — Dark Mode toggle (real theme), Notifications, Auto-save
 *   3. Appearance   — Dark / Light theme buttons (real toggle)
 *   4. Danger Zone  — Reset Dashboard with confirmation modal
 */

import { useState, useCallback, useRef } from "react";
import { Save, AlertTriangle } from "lucide-react";
import Toast from "@/components/ui/Toast";
import { useUser } from "@/context/UserContext";
import { useTheme } from "@/context/ThemeContext";

// ─── Toggle ───────────────────────────────────────────────────────────────────

function Toggle({ checked, onChange }: { checked: boolean; onChange: (val: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        position: 'relative',
        width: '44px',
        height: '24px',
        borderRadius: '12px',
        backgroundColor: checked ? '#6366f1' : '#475569',
        border: 'none',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '3px',
          left: checked ? '23px' : '3px',
          width: '18px',
          height: '18px',
          borderRadius: '50%',
          backgroundColor: 'white',
          transition: 'left 0.3s',
        }}
      />
    </button>
  );
}

// ─── Confirmation Modal ───────────────────────────────────────────────────────

interface ConfirmModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmModal({ onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
      />
      {/* Dialog */}
      <div className="relative bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 w-full max-w-sm mx-4 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-red-500/15 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={18} className="text-red-400" />
          </div>
          <h3 className="text-[var(--text)] font-semibold text-base">Reset Dashboard</h3>
        </div>
        <p className="text-[var(--subtext)] text-sm mb-6">
          Are you sure? This will reset all data. This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-[var(--border)] text-[var(--subtext)] hover:text-[var(--text)] hover:opacity-80 transition-all duration-200 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 active:scale-95 transition-all duration-200 text-sm font-medium"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  // ── Theme context ──────────────────────────────────────────
  const { theme, toggleTheme } = useTheme();

  // ── User context (shared with Navbar) ─────────────────────
  const { avatar: avatarUrl, setAvatar } = useUser();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Profile state ──────────────────────────────────────────
  const [profile, setProfile] = useState({
    name:     "Ola Farhat",
    email:    "olafarhat579@gmail.com",
    role:     "Frontend Developer",
    location: "Egypt",
  });

  // ── Preference toggles ─────────────────────────────────────
  const [notifications, setNotifications] = useState(true);
  const [autoSave,      setAutoSave]      = useState(false);

  // ── Modal state ────────────────────────────────────────────
  const [resetModalOpen, setResetModalOpen] = useState(false);

  // ── Toast state ────────────────────────────────────────────
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg,     setToastMsg]     = useState("");

  const showToast = useCallback((msg: string) => {
    setToastVisible(false);
    setToastMsg(msg);
    setTimeout(() => setToastVisible(true), 50);
  }, []);

  // ── Handlers ───────────────────────────────────────────────

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatar(url);
    showToast("Profile photo updated! ✅");
    e.target.value = "";
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Profile updated successfully! ✅");
  };

  const handleDarkModeToggle = (next: boolean) => {
    toggleTheme();
    showToast(next ? "Dark mode enabled ✅" : "Light mode enabled ✅");
  };

  const handleNotificationsToggle = (next: boolean) => {
    setNotifications(next);
    showToast(next ? "Notifications enabled ✅" : "Notifications disabled 🔕");
  };

  const handleAutoSaveToggle = (next: boolean) => {
    setAutoSave(next);
    showToast(next ? "Auto-save enabled ✅" : "Auto-save disabled");
  };

  const handleResetConfirm = () => {
    setResetModalOpen(false);
    showToast("Dashboard reset successfully");
  };

  // ── Render ─────────────────────────────────────────────────

  return (
    <>
      <div className="space-y-6 max-w-2xl">
        {/* ── Page title ─────────────────────────────────────── */}
        <div>
          <h1 className="text-[var(--text)] text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-[var(--subtext)] text-sm mt-1">
            Manage your account and preferences.
          </p>
        </div>

        {/* ── Profile section ────────────────────────────────── */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 space-y-5">
          <h2 className="text-[var(--text)] font-semibold text-base">Profile</h2>

          {/* Avatar */}
          <div className="flex items-center gap-4">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Profile avatar"
                className="w-14 h-14 rounded-full object-cover flex-shrink-0 ring-2 ring-indigo-500/50"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-indigo-500 flex items-center justify-center text-lg font-bold text-white select-none flex-shrink-0">
                OL
              </div>
            )}
            <div>
              <p className="text-[var(--text)] font-medium">{profile.name}</p>
              <p className="text-[var(--subtext)] text-sm">{profile.email}</p>
            </div>
            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/gif"
              className="hidden"
              onChange={handlePhotoChange}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="ml-auto px-4 py-2 rounded-lg bg-[var(--border)] text-[var(--subtext)] hover:text-[var(--text)] hover:opacity-80 transition-all duration-200 text-sm font-medium"
            >
              Change photo
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSaveProfile}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              {(
                [
                  { key: "name",     label: "Full name",     type: "text"  },
                  { key: "email",    label: "Email address", type: "email" },
                  { key: "role",     label: "Role",          type: "text"  },
                  { key: "location", label: "Location",      type: "text"  },
                ] as const
              ).map(({ key, label, type }) => (
                <div key={key}>
                  <label
                    htmlFor={`profile-${key}`}
                    className="block text-[var(--subtext)] text-xs font-medium mb-1.5"
                  >
                    {label}
                  </label>
                  <input
                    id={`profile-${key}`}
                    type={type}
                    value={profile[key]}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text)] focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 active:scale-95 transition-all duration-200 shadow shadow-indigo-500/30"
            >
              <Save size={15} />
              Save changes
            </button>
          </form>
        </section>

        {/* ── Preferences section ─────────────────────────────── */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 space-y-1">
          <h2 className="text-[var(--text)] font-semibold text-base mb-4">Preferences</h2>

          {/* Dark Mode */}
          <div className="flex items-center justify-between py-3 border-b border-[var(--border)]/50">
            <div>
              <p className="text-[var(--text)] text-sm font-medium">Dark Mode</p>
              <p className="text-[var(--subtext)] text-xs mt-0.5">
                Switch between dark and light interface
              </p>
            </div>
            <Toggle
              checked={theme === 'dark'}
              onChange={handleDarkModeToggle}
            />
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between py-3 border-b border-[var(--border)]/50">
            <div>
              <p className="text-[var(--text)] text-sm font-medium">Notifications</p>
              <p className="text-[var(--subtext)] text-xs mt-0.5">
                Receive in-app and email alerts
              </p>
            </div>
            <Toggle
              checked={notifications}
              onChange={handleNotificationsToggle}
            />
          </div>

          {/* Auto-save */}
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-[var(--text)] text-sm font-medium">Auto-save</p>
              <p className="text-[var(--subtext)] text-xs mt-0.5">
                Automatically save form changes as you type
              </p>
            </div>
            <Toggle
              checked={autoSave}
              onChange={handleAutoSaveToggle}
            />
          </div>
        </section>

        {/* ── Appearance section ──────────────────────────────── */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 space-y-4">
          <h2 className="text-[var(--text)] font-semibold text-base">Appearance</h2>
          <p className="text-[var(--subtext)] text-sm">
            Choose your preferred interface theme.
          </p>
          <div className="flex gap-3">
            {/* Dark button */}
            <button
              type="button"
              onClick={theme !== 'dark' ? toggleTheme : undefined}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all duration-200 ${
                theme === 'dark'
                  ? 'bg-indigo-500/20 border-indigo-500/40 cursor-default'
                  : 'border-[var(--border)] opacity-60 hover:opacity-100 cursor-pointer'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-[#0F172A] border-2 border-indigo-400 inline-block" />
              <span className={`text-sm font-medium ${theme === 'dark' ? 'text-indigo-400' : 'text-[var(--subtext)]'}`}>
                Dark
              </span>
            </button>

            {/* Light button */}
            <button
              type="button"
              onClick={theme !== 'light' ? toggleTheme : undefined}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all duration-200 ${
                theme === 'light'
                  ? 'bg-indigo-500/20 border-indigo-500/40 cursor-default'
                  : 'border-[var(--border)] opacity-60 hover:opacity-100 cursor-pointer'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white border-2 border-slate-300 inline-block" />
              <span className={`text-sm font-medium ${theme === 'light' ? 'text-indigo-400' : 'text-[var(--subtext)]'}`}>
                Light
              </span>
            </button>
          </div>
        </section>

        {/* ── Danger Zone section ─────────────────────────────── */}
        <section className="bg-[var(--card)] border border-red-500/30 rounded-xl p-6 space-y-4">
          <h2 className="text-red-400 font-semibold text-base">Danger Zone</h2>
          <p className="text-[var(--subtext)] text-sm">
            Irreversible actions that affect your entire dashboard.
          </p>
          <div className="flex items-center justify-between py-3 border border-red-500/20 rounded-lg px-4 bg-red-500/5">
            <div>
              <p className="text-[var(--text)] text-sm font-medium">Reset Dashboard</p>
              <p className="text-[var(--subtext)] text-xs mt-0.5">
                Erase all data and restore default settings
              </p>
            </div>
            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/40 text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 active:scale-95 transition-all duration-200 text-sm font-medium flex-shrink-0 ml-4"
            >
              Reset
            </button>
          </div>
        </section>
      </div>

      {/* ── Confirmation Modal ────────────────────────────────── */}
      {resetModalOpen && (
        <ConfirmModal
          onConfirm={handleResetConfirm}
          onCancel={() => setResetModalOpen(false)}
        />
      )}

      {/* ── Toast ─────────────────────────────────────────────── */}
      <Toast
        message={toastMsg}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </>
  );
}
