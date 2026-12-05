"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon } from "@/components/SocialIcons";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

// Deterministic fallback grid when GitHub contributions endpoint is offline or rate-limited
function generateFallbackContributions(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const totalDays = 26 * 7; // 26 weeks
  const now = new Date();
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const seed = (i * 17 + d.getDay() * 13) % 11;
    const level: 0 | 1 | 2 | 3 | 4 =
      seed < 4 ? 0 : seed < 7 ? 1 : seed < 9 ? 2 : seed === 9 ? 3 : 4;
    const count = level === 0 ? 0 : level * 2;
    days.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }
  return days;
}

const levelColors: Record<number, string> = {
  0: "bg-slate-800/80 border-slate-800",
  1: "bg-sky-950 border-sky-800/60",
  2: "bg-sky-700/70 border-sky-600/60",
  3: "bg-sky-500/85 border-sky-400/70",
  4: "bg-cyan-300 border-cyan-200",
};

// Live GitHub Contribution Activity Graph card with graceful fallback
export default function GitHubActivityCard() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${portfolioData.contact.githubUsername}?y=last`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Failed to load contributions");
        const data = (await res.json()) as ContributionApiResponse;

        if (Array.isArray(data.contributions) && data.contributions.length > 0) {
          // Show last 32 weeks (224 days) for crisp layout fit
          const recent = data.contributions.slice(-224);
          const apiTotal =
            data.total?.lastYear ??
            recent.reduce((acc, item) => acc + item.count, 0);
          setDays(recent);
          setTotalCount(apiTotal);
          setIsLive(true);
          setLoading(false);
          return;
        }
        throw new Error("Empty contributions payload");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        const fallback = generateFallbackContributions();
        setDays(fallback);
        setTotalCount(fallback.reduce((acc, item) => acc + item.count, 0));
        setIsLive(false);
        setLoading(false);
      }
    }

    loadContributions();
    return () => controller.abort();
  }, []);

  // Group days into weekly columns of 7
  const weeks = useMemo(() => {
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      cols.push(days.slice(i, i + 7));
    }
    return cols;
  }, [days]);

  return (
    <div className="mt-10 rounded-2xl border border-slate-800/80 bg-[#0b1120] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-white">
              GitHub Contribution Activity
            </h3>
            <p className="font-mono text-[11px] text-slate-400">
              {loading
                ? "Fetching activity..."
                : `${totalCount} contributions • ${
                    isLive ? "Live from GitHub" : "Offline sample view"
                  }`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {hoveredDay && (
            <span className="hidden rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300 sm:inline-block">
              {hoveredDay.date}: {hoveredDay.count} contribution
              {hoveredDay.count === 1 ? "" : "s"}
            </span>
          )}
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>@{portfolioData.contact.githubUsername}</span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Heatmap Grid */}
      {loading ? (
        <div className="h-24 animate-pulse rounded-xl bg-slate-900/70" />
      ) : (
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex gap-1.5">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1.5">
                {week.map((day) => (
                  <button
                    key={day.date}
                    type="button"
                    onMouseEnter={() => setHoveredDay(day)}
                    onFocus={() => setHoveredDay(day)}
                    title={`${day.date}: ${day.count} contribution${
                      day.count === 1 ? "" : "s"
                    }`}
                    aria-label={`${day.date}: ${day.count} contributions`}
                    className={`h-3 w-3 rounded-[3px] border transition-transform hover:scale-125 ${
                      levelColors[day.level] ?? levelColors[0]
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
        <span className="font-mono">
          {hoveredDay
            ? `${hoveredDay.date} • ${hoveredDay.count} contributions`
            : "Hover any square to inspect daily activity"}
        </span>
        <div className="flex items-center gap-1.5 font-mono">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className={`h-2.5 w-2.5 rounded-[2px] border ${levelColors[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
