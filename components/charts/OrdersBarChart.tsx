"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ordersData } from "@/data/mockData";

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
        {payload[0].value} orders
      </p>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function OrdersBarChart() {
  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)' }}
    >
      {/* Card header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="font-semibold text-base" style={{ color: 'var(--text)' }}>Orders per Month</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--subtext)' }}>Full year overview</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
          <span className="text-xs" style={{ color: 'var(--subtext)' }}>Orders</span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={ordersData}
            margin={{ top: 5, right: 5, bottom: 5, left: -20 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--card-border)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fill: 'var(--subtext)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--subtext)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: 'var(--card-border)', opacity: 0.5 }}
            />
            <Bar dataKey="orders" radius={[4, 4, 0, 0]} maxBarSize={32}>
              {ordersData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill="#10B981"
                  fillOpacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
