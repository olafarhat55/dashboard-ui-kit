"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { revenueData } from "@/data/mockData";

// ─── Custom tooltip ───────────────────────────────────────────────────────────

interface TooltipPayloadItem {
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="rounded-lg px-3 py-2 shadow-xl border"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)' }}
    >
      <p className="text-xs mb-1" style={{ color: 'var(--subtext)' }}>{label}</p>
      <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
        ${payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function RevenueLineChart() {
  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)' }}
    >
      {/* Card header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="font-semibold text-base" style={{ color: 'var(--text)' }}>Revenue Overview</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--subtext)' }}>Last 7 days</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" />
          <span className="text-xs" style={{ color: 'var(--subtext)' }}>Revenue</span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={revenueData}
            margin={{ top: 5, right: 5, bottom: 5, left: -20 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--card-border)"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tick={{ fill: 'var(--subtext)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--subtext)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `$${v / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366F1"
              strokeWidth={2.5}
              dot={{ fill: "#6366F1", strokeWidth: 2, r: 4, stroke: 'var(--card)' }}
              activeDot={{ r: 6, fill: "#6366F1", stroke: 'var(--card)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
