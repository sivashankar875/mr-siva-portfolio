"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Papa from "papaparse";
import { motion } from "framer-motion";
import {
  Upload,
  FileSpreadsheet,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";

const CsvAutoChart = dynamic(() => import("@/components/CsvAutoChart"), {
  ssr: false,
  loading: () => (
    <div className="h-72 animate-pulse rounded-xl border border-slate-800 bg-slate-900/50" />
  ),
});

const MAX_BYTES = 1024 * 1024; // 1 MB

const SAMPLE_CSV = `Region,Category,Orders,Revenue
North,Electronics,142,48200
South,Electronics,118,39500
West,Apparel,195,27400
East,Apparel,121,16800
North,Home,88,21900
South,Home,104,25600`;

interface ColumnStat {
  name: string;
  kind: "numeric" | "categorical";
  nonNull: number;
  summary: string;
}

// Client-side CSV-to-Insights demo using PapaParse + Recharts + optional 20-row /api/chat summary
export default function CsvInsightsDemo() {
  const [fileName, setFileName] = useState<string>("");
  const [rows, setRows] = useState<Array<Record<string, string | number>>>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [error, setError] = useState<string>("");
  const [aiInsight, setAiInsight] = useState<string>("");
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  const parseCsvText = (text: string, label: string) => {
    setError("");
    setAiInsight("");
    const result = Papa.parse<Record<string, string | number>>(text, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
    });

    if (result.errors.length > 0 && result.data.length === 0) {
      setError("Unable to parse CSV file. Check header formatting.");
      return;
    }

    const parsedRows = result.data.filter(
      (r) => Object.keys(r).length > 0
    );
    const parsedHeaders =
      result.meta.fields?.filter(Boolean) ??
      (parsedRows[0] ? Object.keys(parsedRows[0]) : []);

    if (parsedRows.length === 0 || parsedHeaders.length === 0) {
      setError("CSV appears empty or missing header columns.");
      return;
    }

    setFileName(label);
    setHeaders(parsedHeaders);
    setRows(parsedRows);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isCsv =
      file.name.toLowerCase().endsWith(".csv") ||
      file.type === "text/csv" ||
      file.type === "application/vnd.ms-excel";

    if (!isCsv) {
      setError("Please upload a valid .csv file.");
      return;
    }

    if (file.size > MAX_BYTES) {
      setError("File exceeds the 1 MB limit. Please upload a smaller CSV.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      parseCsvText(String(reader.result ?? ""), file.name);
    };
    reader.onerror = () => {
      setError("Failed to read the uploaded file.");
    };
    reader.readAsText(file);
  };

  const columnStats = useMemo<ColumnStat[]>(() => {
    return headers.map((col) => {
      const vals = rows
        .map((r) => r[col])
        .filter((v) => v !== null && v !== undefined && v !== "");
      const nums = vals.filter(
        (v): v is number => typeof v === "number" && !Number.isNaN(v)
      );

      if (nums.length > 0 && nums.length >= vals.length * 0.6) {
        const min = Math.min(...nums);
        const max = Math.max(...nums);
        const avg = nums.reduce((s, n) => s + n, 0) / nums.length;
        return {
          name: col,
          kind: "numeric",
          nonNull: vals.length,
          summary: `min ${min} • max ${max} • avg ${avg.toFixed(1)}`,
        };
      }

      const uniqueCount = new Set(vals.map((v) => String(v))).size;
      return {
        name: col,
        kind: "categorical",
        nonNull: vals.length,
        summary: `${uniqueCount} unique values`,
      };
    });
  }, [headers, rows]);

  const chartConfig = useMemo(() => {
    const numCol = columnStats.find((c) => c.kind === "numeric")?.name;
    const catCol =
      columnStats.find((c) => c.kind === "categorical")?.name ?? headers[0];
    if (!numCol || !catCol) return null;
    return {
      labelKey: catCol,
      valueKey: numCol,
      data: rows.slice(0, 15),
    };
  }, [columnStats, headers, rows]);

  const handleGenerateInsight = async () => {
    if (rows.length === 0 || aiLoading) return;
    setAiLoading(true);
    setAiInsight("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          csvSample: {
            fileName,
            rowCount: rows.length,
            columnCount: headers.length,
            sampleRows: rows.slice(0, 20),
          },
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      setAiInsight(
        res.ok && data.reply
          ? data.reply
          : (data.error ?? "Unable to generate AI summary right now.")
      );
    } catch {
      setAiInsight("Network error while contacting /api/chat.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <section
      id="csv-insights"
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
            <FileSpreadsheet className="h-3.5 w-3.5" />
            <span>Interactive Demo • CSV-to-Insights</span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Upload a CSV for instant stats &amp; auto-chart
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Parses client-side with PapaParse (max 1 MB). Optionally sends a
                20-row sample to <code>/api/chat</code> for a plain-language
                summary.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload CSV (≤ 1 MB)</span>
                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              <button
                type="button"
                onClick={() => parseCsvText(SAMPLE_CSV, "sample_ecommerce.csv")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                Load Sample CSV
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-950/30 px-4 py-3 text-xs text-rose-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {rows.length > 0 && (
            <div className="mt-8 space-y-6">
              {/* Row/Col Summary + AI Button */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-[#0b1120] p-5">
                <div className="flex flex-wrap gap-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-400">
                      File
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                      {fileName}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-400">
                      Rows
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-sky-300">
                      {rows.length}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-400">
                      Columns
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-indigo-300">
                      {headers.length}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateInsight}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 disabled:opacity-50"
                >
                  {aiLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  <span>AI Summary (20-Row Sample)</span>
                </button>
              </div>

              {aiInsight && (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/15 p-5 text-xs leading-relaxed text-slate-200">
                  <p className="mb-1.5 font-mono text-[11px] uppercase text-emerald-400">
                    Plain-Language Sample Insight
                  </p>
                  <p className="whitespace-pre-wrap">{aiInsight}</p>
                </div>
              )}

              <div className="grid gap-6 lg:grid-cols-12">
                {/* Column Stats */}
                <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-5 lg:col-span-5">
                  <h3 className="mb-4 text-sm font-semibold text-white">
                    Column Summary Stats
                  </h3>
                  <div className="space-y-2.5">
                    {columnStats.map((col) => (
                      <div
                        key={col.name}
                        className="rounded-xl border border-slate-800 bg-slate-900/60 p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-white">
                            {col.name}
                          </span>
                          <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                            {col.kind}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-[11px] text-slate-400">
                          {col.nonNull} non-null • {col.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Auto-Chart */}
                <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-5 lg:col-span-7">
                  <h3 className="mb-4 text-sm font-semibold text-white">
                    {chartConfig
                      ? `Auto-Chart: ${chartConfig.valueKey} by ${chartConfig.labelKey}`
                      : "Auto-Chart"}
                  </h3>
                  {chartConfig ? (
                    <CsvAutoChart
                      data={chartConfig.data}
                      labelKey={chartConfig.labelKey}
                      valueKey={chartConfig.valueKey}
                    />
                  ) : (
                    <p className="py-16 text-center text-xs text-slate-400">
                      Upload a CSV with at least one numeric column and one label
                      column to render an auto-chart.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
