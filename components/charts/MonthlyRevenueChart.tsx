"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { analyticsData } from "@/data/mockData";

// ─── Custom tooltip ───────────────────────────────────────────────────────────

interface TooltipPayloadItem {
  dataKey: string;
  value: number;
  color: string;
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
      className="rounded-lg px-3 py-2.5 shadow-xl border space-y-1"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)' }}
    >
      <p className="text-xs mb-1.5" style={{ color: 'var(--subtext)' }}>{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs capitalize" style={{ color: 'var(--subtext)' }}>{entry.dataKey}</span>
          <span className="text-xs font-semibold ml-auto pl-4" style={{ color: 'var(--text)' }}>
            ${entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function MonthlyRevenueChart() {
  const data = analyticsData.monthlyRevenue;

  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)' }}
    >
      {/* Card header */}
      <div className="mb-5">
        <h2 className="font-semibold text-base" style={{ color: 'var(--text)' }}>Revenue vs Target</h2>
        <p className="text-sm mt-0.5" style={{ color: 'var(--subtext)' }}>Monthly comparison — full year</p>
      </div>

      {/* Chart */}
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 5, bottom: 5, left: -10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: 'var(--subtext)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--subtext)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `$${v / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value: string) => (
                <span className="text-xs capitalize" style={{ color: 'var(--subtext)' }}>{value}</span>
              )}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366F1"
              strokeWidth={2.5}
              dot={{ fill: "#6366F1", strokeWidth: 2, r: 3, stroke: 'var(--card)' }}
              activeDot={{ r: 5, fill: "#6366F1", stroke: 'var(--card)', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="target"
              stroke="var(--card-border)"
              strokeWidth={2}
              strokeDasharray="5 4"
              dot={false}
              activeDot={{ r: 4, fill: 'var(--subtext)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
