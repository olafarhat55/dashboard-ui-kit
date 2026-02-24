"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { analyticsData } from "@/data/mockData";

// ─── Custom tooltip ───────────────────────────────────────────────────────────

interface TooltipPayloadItem {
  name: string;
  value: number;
  payload: { color: string };
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  const item = payload[0];
  return (
    <div
      className="rounded-lg px-3 py-2 shadow-xl border"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)' }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: item.payload.color }}
        />
        <p className="text-xs" style={{ color: 'var(--subtext)' }}>{item.name}</p>
      </div>
      <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{item.value}%</p>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

interface DonutChartProps {
  title?: string;
  subtitle?: string;
}

export default function DonutChart({
  title = "Traffic Sources",
  subtitle = "By channel",
}: DonutChartProps) {
  const data = analyticsData.trafficSources;

  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)' }}
    >
      {/* Card header */}
      <div className="mb-2">
        <h2 className="font-semibold text-base" style={{ color: 'var(--text)' }}>{title}</h2>
        <p className="text-sm mt-0.5" style={{ color: 'var(--subtext)' }}>{subtitle}</p>
      </div>

      {/* Donut chart */}
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  opacity={0.9}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-1 gap-2 mt-1">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs flex-1 truncate" style={{ color: 'var(--subtext)' }}>
              {entry.name}
            </span>
            <span className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
              {entry.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
