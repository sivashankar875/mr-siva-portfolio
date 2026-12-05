"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface CsvAutoChartProps {
  data: Array<Record<string, string | number>>;
  labelKey: string;
  valueKey: string;
}

// Lazy-loaded Recharts bar chart with explicit h-72 container for CSV-to-Insights
export default function CsvAutoChart({
  data,
  labelKey,
  valueKey,
}: CsvAutoChartProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 8, right: 12, left: -12, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey={labelKey}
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
            dataKey={valueKey}
            fill="#34d399"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
