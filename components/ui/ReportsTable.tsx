"use client";

import { useState, useCallback } from "react";
import { Download, Plus, RefreshCw, FileText } from "lucide-react";
import Toast from "./Toast";
import { reportsData } from "@/data/mockData";
import type { Report } from "@/data/mockData";

// ─── Status badge ─────────────────────────────────────────────────────────────

const statusStyles: Record<Report["status"], string> = {
  Ready:      "bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30",
  Processing: "bg-amber-500/20  text-amber-400  ring-1 ring-amber-500/30",
  Failed:     "bg-red-500/20    text-red-400    ring-1 ring-red-500/30",
};

const statusDot: Record<Report["status"], string> = {
  Ready:      "bg-emerald-400",
  Processing: "bg-amber-400",
  Failed:     "bg-red-400",
};

// ─── Type badge colours ───────────────────────────────────────────────────────

const typeColours: Record<string, string> = {
  Sales:     "text-indigo-400",
  Users:     "text-emerald-400",
  Finance:   "text-amber-400",
  Orders:    "text-red-400",
  Analytics: "text-purple-400",
};

// ─── Counter for new generated report IDs ─────────────────────────────────────

let generatedCount = 0;

function nextId(): string {
  generatedCount += 1;
  return `RPT${String(reportsData.length + generatedCount).padStart(3, "0")}`;
}

function todayLabel(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day:   "numeric",
    year:  "numeric",
  });
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ReportsTable() {
  const [reports, setReports] = useState<Report[]>(reportsData);

  // Toast
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg,     setToastMsg]     = useState("");

  const showToast = useCallback((msg: string) => {
    setToastVisible(false);
    setToastMsg(msg);
    setTimeout(() => setToastVisible(true), 50);
  }, []);

  // ── Generate new report ──────────────────────────────────────────────────
  const handleGenerate = () => {
    const newReport: Report = {
      id:          nextId(),
      name:        "New Report",
      type:        "Custom",
      createdDate: todayLabel(),
      status:      "Processing",
    };
    setReports((prev) => [newReport, ...prev]);
    showToast("Report generation started! ✅");

    // Simulate processing → Ready after 3 s
    setTimeout(() => {
      setReports((prev) =>
        prev.map((r) =>
          r.id === newReport.id ? { ...r, name: "Custom Report", status: "Ready" } : r
        )
      );
    }, 3000);
  };

  // ── Download ─────────────────────────────────────────────────────────────
  const handleDownload = (report: Report) => {
    if (report.status === "Processing") {
      showToast("Report is still processing, please wait…");
      return;
    }
    if (report.status === "Failed") {
      showToast("This report failed to generate and cannot be downloaded.");
      return;
    }
    showToast(`Downloading ${report.name}…`);
  };

  return (
    <>
      {/* ── Card ──────────────────────────────────────────────── */}
      <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5">
        {/* Header row with Generate button */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-[var(--text)] font-semibold text-base">All Reports</h2>
            <p className="text-[var(--subtext)] text-sm mt-0.5">
              {reports.length} report{reports.length !== 1 ? "s" : ""}
            </p>
          </div>

          <button
            onClick={handleGenerate}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 active:scale-95 transition-all duration-200 shadow shadow-indigo-500/30"
          >
            <Plus size={15} />
            Generate New Report
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--card-border)]">
                {["Report Name", "Type", "Created Date", "Status", ""].map(
                  (h, i) => (
                    <th
                      key={`${h}-${i}`}
                      className={`text-left text-[var(--subtext)] text-xs font-semibold tracking-wider pb-3 uppercase ${
                        i === 1 ? "hidden sm:table-cell" :
                        i === 2 ? "hidden md:table-cell" :
                        i === 4 ? "text-right"           : ""
                      }`}
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--card-border)]">
              {reports.map((report) => (
                <tr
                  key={report.id}
                  className="hover:bg-[var(--card-border)]/30 transition-colors duration-150"
                >
                  {/* Report Name */}
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                        <FileText size={14} className="text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-[var(--text)] text-sm font-medium">{report.name}</p>
                        <p className="text-[var(--subtext)] text-xs font-mono">{report.id}</p>
                      </div>
                    </div>
                  </td>

                  {/* Type */}
                  <td className="py-3.5 hidden sm:table-cell">
                    <span
                      className={`text-sm font-medium ${
                        typeColours[report.type] ?? "text-[var(--subtext)]"
                      }`}
                    >
                      {report.type}
                    </span>
                  </td>

                  {/* Created Date */}
                  <td className="py-3.5 hidden md:table-cell">
                    <span className="text-[var(--subtext)] text-sm">{report.createdDate}</span>
                  </td>

                  {/* Status */}
                  <td className="py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[report.status]}`}
                    >
                      {report.status === "Processing" ? (
                        <RefreshCw size={10} className="animate-spin" />
                      ) : (
                        <span className={`w-1.5 h-1.5 rounded-full ${statusDot[report.status]}`} />
                      )}
                      {report.status}
                    </span>
                  </td>

                  {/* Download */}
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => handleDownload(report)}
                      disabled={report.status === "Processing"}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                        report.status === "Ready"
                          ? "bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 active:scale-95"
                          : report.status === "Failed"
                          ? "bg-red-500/10 text-red-400/60 cursor-not-allowed"
                          : "bg-[var(--card-border)]/50 text-[var(--subtext)] cursor-not-allowed"
                      }`}
                      aria-label={`Download ${report.name}`}
                    >
                      <Download size={12} />
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast */}
      <Toast
        message={toastMsg}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </>
  );
}
