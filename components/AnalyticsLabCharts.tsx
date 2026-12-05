"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import type { AnalyticsSampleRow } from "@/data/portfolio";

interface AnalyticsLabChartsProps {
  rows: AnalyticsSampleRow[];
}

// Client-only Recharts dashboards with explicit h-72 containers for Next.js 16 compatibility
export default function AnalyticsLabCharts({ rows }: AnalyticsLabChartsProps) {
  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center text-xs text-slate-400">
        No records match the selected Season and Region filters. Try resetting to All.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Dashboard 1: Crop Yield Comparison */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-5">
        <h3 className="text-sm font-semibold text-white">
          1. Crop Yield by Observation (t/ha)
        </h3>
        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={rows}
              margin={{ top: 8, right: 12, left: -12, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                dataKey="crop"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={{ stroke: "#334155" }}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={{ stroke: "#334155" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "10px",
                  fontSize: "12px",
                  color: "#f8fafc",
                }}
              />
              <Bar
                dataKey="yieldTonsPerHa"
                name="Yield (t/ha)"
                fill="#38bdf8"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Rice (South India) and Wheat (North India) lead sample yields in their
          respective Kharif and Rabi seasons.
        </p>
      </div>

      {/* Dashboard 2: Rainfall vs Soil Moisture */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-5">
        <h3 className="text-sm font-semibold text-white">
          2. Rainfall (mm) & Soil Moisture (%) Profile
        </h3>
        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={rows}
              margin={{ top: 8, right: 12, left: -8, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                dataKey="crop"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={{ stroke: "#334155" }}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={{ stroke: "#334155" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "10px",
                  fontSize: "12px",
                  color: "#f8fafc",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px", color: "#cbd5e1" }} />
              <Area
                type="monotone"
                dataKey="rainfallMm"
                name="Rainfall (mm)"
                stroke="#818cf8"
                fill="#818cf8"
                fillOpacity={0.2}
              />
              <Area
                type="monotone"
                dataKey="soilMoisturePct"
                name="Soil Moisture (%)"
                stroke="#34d399"
                fill="#34d399"
                fillOpacity={0.22}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Soil moisture tracks seasonal rainfall intensity closely, highlighting
          the need for season-aware irrigation thresholds.
        </p>
      </div>
    </div>
  );
}
