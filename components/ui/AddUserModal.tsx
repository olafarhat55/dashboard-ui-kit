"use client";

import { useState, useRef, useEffect } from "react";
import { X, UserPlus } from "lucide-react";
import type { User } from "@/data/mockData";

// ─── Types ────────────────────────────────────────────────────────────────────

/** Shape of the form — no id/joinDate/avatar, those are generated on submit */
interface UserFormData {
  name:   string;
  email:  string;
  role:   User["role"];
  status: User["status"];
}

interface AddUserModalProps {
  open:     boolean;
  onClose:  () => void;
  /** Called with the completed user object when the form is submitted */
  onSubmit: (user: User) => void;
  /** Highest existing id so we can generate the next one */
  nextId:   number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Generate two-letter avatar initials from a name */
function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function todayLabel(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day:   "numeric",
    year:  "numeric",
  });
}

const BLANK: UserFormData = { name: "", email: "", role: "Viewer", status: "Active" };

// ─── Component ────────────────────────────────────────────────────────────────

export default function AddUserModal({
  open,
  onClose,
  onSubmit,
  nextId,
}: AddUserModalProps) {
  const [form,   setForm]   = useState<UserFormData>(BLANK);
  const [errors, setErrors] = useState<Partial<UserFormData>>({});
  const nameRef = useRef<HTMLInputElement>(null);

  // Reset form and focus first field when opened
  useEffect(() => {
    if (open) {
      setForm(BLANK);
      setErrors({});
      setTimeout(() => nameRef.current?.focus(), 50);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  // ── Validation ────────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const next: Partial<UserFormData> = {};
    if (!form.name.trim())  next.name  = "Full name is required.";
    if (!form.email.trim()) {
      next.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newUser: User = {
      id:       nextId,
      name:     form.name.trim(),
      email:    form.email.trim().toLowerCase(),
      role:     form.role,
      status:   form.status,
      joinDate: todayLabel(),
      avatar:   initials(form.name),
    };

    onSubmit(newUser);
    onClose();
  };

  const set = (field: keyof UserFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  return (
    /* ── Backdrop ──────────────────────────────────────────── */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-labelledby="add-user-title"
    >
      {/* ── Panel ─────────────────────────────────────────────── */}
      <div
        className="w-full max-w-md bg-[var(--card)] border border-[var(--card-border)] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--card-border)]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <UserPlus size={16} className="text-emerald-400" />
            </div>
            <h2 id="add-user-title" className="text-[var(--text)] font-semibold text-base">
              Add New User
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--subtext)] hover:text-[var(--text)] hover:bg-[var(--card-border)] transition-all duration-200"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-5 space-y-4">

            {/* Full Name */}
            <div>
              <label htmlFor="user-name" className="block text-[var(--text)] text-sm font-medium mb-1.5">
                Full Name <span className="text-red-400">*</span>
              </label>
              <input
                id="user-name"
                ref={nameRef}
                type="text"
                value={form.name}
                onChange={set("name")}
                placeholder="e.g. Jane Smith"
                className={`w-full bg-[var(--bg)] border rounded-xl px-4 py-2.5 text-sm text-[var(--text)] placeholder-[var(--subtext)] focus:outline-none transition-colors ${
                  errors.name
                    ? "border-red-500 focus:border-red-500"
                    : "border-[var(--card-border)] focus:border-indigo-500"
                }`}
              />
              {errors.name && <p className="mt-1.5 text-red-400 text-xs">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="user-email" className="block text-[var(--text)] text-sm font-medium mb-1.5">
                Email Address <span className="text-red-400">*</span>
              </label>
              <input
                id="user-email"
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="e.g. jane@example.com"
                className={`w-full bg-[var(--bg)] border rounded-xl px-4 py-2.5 text-sm text-[var(--text)] placeholder-[var(--subtext)] focus:outline-none transition-colors ${
                  errors.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-[var(--card-border)] focus:border-indigo-500"
                }`}
              />
              {errors.email && <p className="mt-1.5 text-red-400 text-xs">{errors.email}</p>}
            </div>

            {/* Role + Status side by side */}
            <div className="grid grid-cols-2 gap-4">
              {/* Role */}
              <div>
                <label htmlFor="user-role" className="block text-[var(--text)] text-sm font-medium mb-1.5">
                  Role
                </label>
                <select
                  id="user-role"
                  value={form.role}
                  onChange={set("role")}
                  className="w-full bg-[var(--bg)] border border-[var(--card-border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text)] focus:outline-none focus:border-indigo-500 transition-colors appearance-none cursor-pointer"
                >
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label htmlFor="user-status" className="block text-[var(--text)] text-sm font-medium mb-1.5">
                  Status
                </label>
                <select
                  id="user-status"
                  value={form.status}
                  onChange={set("status")}
                  className="w-full bg-[var(--bg)] border border-[var(--card-border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text)] focus:outline-none focus:border-indigo-500 transition-colors appearance-none cursor-pointer"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[var(--card-border)]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--subtext)] hover:text-[var(--text)] hover:bg-[var(--card-border)] transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-500 text-white hover:bg-emerald-600 active:scale-95 transition-all duration-200 shadow shadow-emerald-500/30"
            >
              <UserPlus size={14} />
              Add User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
