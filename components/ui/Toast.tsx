"use client";

import { useEffect, useState } from "react";
import { CheckCircle, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ToastProps {
  /** Text to display inside the toast */
  message: string;
  /** Controlled visibility — set to true to show, false to hide */
  visible: boolean;
  /** Called after the auto-dismiss delay (or when × is clicked) */
  onClose: () => void;
  /** Auto-dismiss delay in ms. Default: 3000 */
  duration?: number;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Simple toast notification.
 *
 * Appears at the bottom-right, slides up on show, fades out before unmounting.
 * Auto-dismisses after `duration` ms (default 3 s).
 */
export default function Toast({
  message,
  visible,
  onClose,
  duration = 3000,
}: ToastProps) {
  // `rendered` controls whether the DOM node exists.
  // `show` drives the CSS transition (opacity + translate).
  const [rendered, setRendered] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      // Mount first, then trigger transition on the next frame.
      setRendered(true);
      const enterFrame = requestAnimationFrame(() => setShow(true));

      // Auto-dismiss: start fade-out after `duration`, then unmount.
      const dismissTimer = setTimeout(() => {
        setShow(false);
        setTimeout(() => {
          setRendered(false);
          onClose();
        }, 300); // matches transition-duration below
      }, duration);

      return () => {
        cancelAnimationFrame(enterFrame);
        clearTimeout(dismissTimer);
      };
    } else {
      // Caller set visible=false externally — animate out then unmount.
      setShow(false);
      const unmountTimer = setTimeout(() => setRendered(false), 300);
      return () => clearTimeout(unmountTimer);
    }
  }, [visible, duration, onClose]);

  if (!rendered) return null;

  const handleClose = () => {
    setShow(false);
    setTimeout(() => {
      setRendered(false);
      onClose();
    }, 300);
  };

  return (
    <div
      role="alert"
      aria-live="polite"
      style={{ transition: "opacity 300ms ease, transform 300ms ease" }}
      className={`
        fixed bottom-6 right-6 z-[100]
        flex items-center gap-3
        bg-[var(--card)] border border-emerald-500/40
        rounded-xl px-4 py-3 shadow-2xl shadow-black/40
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
      `}
    >
      <CheckCircle size={18} className="text-emerald-400 flex-shrink-0" />
      <span className="text-[var(--text)] text-sm font-medium">{message}</span>
      <button
        onClick={handleClose}
        className="ml-1 text-[var(--subtext)] hover:text-[var(--text)] transition-colors"
        aria-label="Dismiss notification"
      >
        <X size={14} />
      </button>
    </div>
  );
}
