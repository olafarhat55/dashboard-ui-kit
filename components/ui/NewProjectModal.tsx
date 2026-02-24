"use client";

import { useState, useRef, useEffect } from "react";
import { X, FolderPlus } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NewProjectModalProps {
  /** Whether the modal is open */
  open: boolean;
  /** Called when the modal should close (cancel / backdrop click / esc) */
  onClose: () => void;
  /** Called with the project name when the form is submitted */
  onSubmit: (name: string) => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Modal with a simple "New Project" form.
 * Fields: Project Name (required), Description (optional).
 * Pressing Escape or clicking the backdrop closes the modal.
 */
export default function NewProjectModal({
  open,
  onClose,
  onSubmit,
}: NewProjectModalProps) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [nameError, setNameError] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Focus the name input when the modal opens; reset fields on close.
  useEffect(() => {
    if (open) {
      setName("");
      setDesc("");
      setNameError("");
      // small delay so the modal is painted before focusing
      setTimeout(() => nameInputRef.current?.focus(), 50);
    }
  }, [open]);

  // Close on Escape key.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError("Project name is required.");
      nameInputRef.current?.focus();
      return;
    }
    onSubmit(name.trim());
    onClose();
  };

  return (
    /* ── Backdrop ──────────────────────────────────────────── */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      {/* ── Panel ─────────────────────────────────────────────── */}
      <div
        className="w-full max-w-md bg-[var(--card)] border border-[var(--card-border)] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()} // prevent backdrop close on inner click
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--card-border)]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
              <FolderPlus size={16} className="text-indigo-400" />
            </div>
            <h2 id="modal-title" className="text-[var(--text)] font-semibold text-base">
              New Project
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
            {/* Project Name */}
            <div>
              <label
                htmlFor="project-name"
                className="block text-[var(--text)] text-sm font-medium mb-1.5"
              >
                Project Name <span className="text-red-400">*</span>
              </label>
              <input
                id="project-name"
                ref={nameInputRef}
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (e.target.value.trim()) setNameError("");
                }}
                placeholder="e.g. Marketing Dashboard"
                className={`w-full bg-[var(--bg)] border rounded-xl px-4 py-2.5 text-sm text-[var(--text)] placeholder-[var(--subtext)] focus:outline-none transition-colors ${
                  nameError
                    ? "border-red-500 focus:border-red-500"
                    : "border-[var(--card-border)] focus:border-indigo-500"
                }`}
              />
              {nameError && (
                <p className="mt-1.5 text-red-400 text-xs">{nameError}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="project-desc"
                className="block text-[var(--text)] text-sm font-medium mb-1.5"
              >
                Description{" "}
                <span className="text-[var(--subtext)] font-normal">(optional)</span>
              </label>
              <textarea
                id="project-desc"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Briefly describe the project…"
                rows={3}
                className="w-full bg-[var(--bg)] border border-[var(--card-border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text)] placeholder-[var(--subtext)] focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              />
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
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95 transition-all duration-200 shadow shadow-indigo-500/30"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
