"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  BarChart3,
  ChevronDown,
  ChevronUp,
  Code2,
  Filter,
} from "lucide-react";
import { portfolioData, type AnalyticsSampleRow } from "@/data/portfolio";

// Lazy-load Recharts inside a "use client" wrapper for Next.js 16 compatibility
const AnalyticsLabCharts = dynamic(
  () => import("@/components/AnalyticsLabCharts"),
  {
    ssr: false,
    loading: () => (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-72 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1120]" />
        <div className="h-72 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1120]" />
      </div>
    ),
  }
);

type SeasonFilter = "All" | AnalyticsSampleRow["season"];
type RegionFilter = "All" | AnalyticsSampleRow["region"];

const seasons: SeasonFilter[] = ["All", "Kharif", "Rabi"];
const regions: RegionFilter[] = [
  "All",
  "Central India",
  "North India",
  "South India",
];

// Live Analytics Lab section with interactive filters, KPIs, Recharts dashboards, and "How I built it" breakdown
export default function AnalyticsLab() {
  const [season, setSeason] = useState<SeasonFilter>("All");
  const [region, setRegion] = useState<RegionFilter>("All");
  const [howBuiltOpen, setHowBuiltOpen] = useState(false);

  const filteredRows = useMemo(() => {
    const rows: AnalyticsSampleRow[] = portfolioData.analyticsLab.dataset;
    return rows.filter((row) => {
      const matchSeason = season === "All" || row.season === season;
      const matchRegion = region === "All" || row.region === region;
      return matchSeason && matchRegion;
    });
  }, [season, region]);

  const kpis = useMemo(() => {
    if (filteredRows.length === 0) {
      return { count: 0, avgYield: "0.0", avgRain: "0", avgMoisture: "0" };
    }
    const sumYield = filteredRows.reduce((s, r) => s + r.yieldTonsPerHa, 0);
    const sumRain = filteredRows.reduce((s, r) => s + r.rainfallMm, 0);
    const sumMoisture = filteredRows.reduce((s, r) => s + r.soilMoisturePct, 0);
    return {
      count: filteredRows.length,
      avgYield: (sumYield / filteredRows.length).toFixed(2),
      avgRain: Math.round(sumRain / filteredRows.length).toString(),
      avgMoisture: Math.round(sumMoisture / filteredRows.length).toString(),
    };
  }, [filteredRows]);

  return (
    <section
      id="analytics-lab"
      className="border-b border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Live Analytics Lab • Sample Dataset</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {portfolioData.analyticsLab.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            {portfolioData.analyticsLab.subtitle}
          </p>

          {/* Filters */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-[#0b1120] p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Filter className="h-3.5 w-3.5 text-sky-400" />
                Season:
              </span>
              {seasons.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeason(s)}
                  className={`rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                    season === s
                      ? "border-sky-400/60 bg-sky-500/15 text-sky-300"
                      : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-slate-400">Region:</span>
              {regions.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                    region === r
                      ? "border-indigo-400/60 bg-indigo-500/15 text-indigo-300"
                      : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* KPI Summary Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-4">
              <p className="font-mono text-[11px] uppercase text-slate-400">
                Sample Observations
              </p>
              <p className="mt-1 text-2xl font-bold text-white">{kpis.count}</p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-4">
              <p className="font-mono text-[11px] uppercase text-slate-400">
                Avg Crop Yield
              </p>
              <p className="mt-1 text-2xl font-bold text-sky-300">
                {kpis.avgYield} <span className="text-xs font-normal">t/ha</span>
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-4">
              <p className="font-mono text-[11px] uppercase text-slate-400">
                Avg Rainfall
              </p>
              <p className="mt-1 text-2xl font-bold text-indigo-300">
                {kpis.avgRain} <span className="text-xs font-normal">mm</span>
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-4">
              <p className="font-mono text-[11px] uppercase text-slate-400">
                Avg Soil Moisture
              </p>
              <p className="mt-1 text-2xl font-bold text-emerald-300">
                {kpis.avgMoisture}%
              </p>
            </div>
          </div>

          {/* Recharts Dashboards */}
          <div className="mt-6">
            <AnalyticsLabCharts rows={filteredRows} />
          </div>

          {/* Collapsible "How I built it" */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setHowBuiltOpen((prev) => !prev)}
              aria-expanded={howBuiltOpen}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
            >
              <Code2 className="h-4 w-4 text-sky-400" />
              <span>How I built it (Cleaning, SQL, Insight, Recommendation)</span>
              {howBuiltOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            {howBuiltOpen && (
              <div className="mt-4 grid gap-4 rounded-2xl border border-slate-800 bg-[#0b1120] p-6 lg:grid-cols-2">
                <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                  <div>
                    <p className="font-mono text-[11px] uppercase text-sky-400">
                      Cleaning Steps
                    </p>
                    <p className="mt-1">
                      {portfolioData.analyticsLab.howIBuiltIt.cleaningSteps}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-amber-400">
                      Insight
                    </p>
                    <p className="mt-1">
                      {portfolioData.analyticsLab.howIBuiltIt.insight}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-emerald-400">
                      Recommendation
                    </p>
                    <p className="mt-1">
                      {portfolioData.analyticsLab.howIBuiltIt.recommendation}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                  <p className="mb-2 font-mono text-[11px] uppercase text-indigo-400">
                    SQL Aggregation Snippet
                  </p>
                  <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
                    <code>{portfolioData.analyticsLab.howIBuiltIt.sqlSnippet}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
