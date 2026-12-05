"use client";

import { useEffect, useState } from "react";
import { Star, ExternalLink, Clock, RefreshCw } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon } from "@/components/SocialIcons";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

const languageColors: Record<string, string> = {
  TypeScript: "bg-sky-400",
  JavaScript: "bg-amber-300",
  Python: "bg-emerald-400",
  Dart: "bg-cyan-400",
  HTML: "bg-orange-400",
  CSS: "bg-indigo-400",
};

const fallbackRepos: GitHubRepo[] = [
  {
    id: 1,
    name: "mr-siva-portfolio",
    description: "Next.js 16 personal portfolio with Siva AI Twin & interactive architectures.",
    html_url: "https://github.com/sivashankar875/mr-siva-portfolio",
    language: "TypeScript",
    stargazers_count: 1,
    updated_at: "2026-12-05T00:00:00Z",
  },
  {
    id: 2,
    name: "CyberTech-AI-3D",
    description: "3D WebGL AI startup landing page built with React Three Fiber.",
    html_url: "https://github.com/sivashankar875/CyberTech-AI-3D",
    language: "TypeScript",
    stargazers_count: 0,
    updated_at: "2025-11-01T00:00:00Z",
  },
  {
    id: 3,
    name: "Krishi-Mitra",
    description: "Cross-platform Flutter agricultural app for Indian farmers with Open-Meteo API.",
    html_url: "https://github.com/sivashankar875/Krishi-Mitra",
    language: "Dart",
    stargazers_count: 0,
    updated_at: "2025-10-15T00:00:00Z",
  },
];

function formatUpdatedDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "Recently";
  }
}

// Live GitHub Repositories feed automatically reflecting newly pushed repositories
export default function LiveGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${portfolioData.contact.githubUsername}/repos?sort=updated&per_page=6`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("GitHub repos API non-200");
        const data = (await res.json()) as GitHubRepo[];
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 6));
          setIsLive(true);
          setLoading(false);
          return;
        }
        throw new Error("Empty repos list");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setRepos(fallbackRepos);
        setIsLive(false);
        setLoading(false);
      }
    }

    fetchRepos();
    return () => controller.abort();
  }, []);

  return (
    <div className="mt-14 rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
            <GitHubIcon className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-white">
              Live GitHub Repositories Feed
            </h3>
            <p className="font-mono text-[11px] text-slate-400">
              {loading
                ? "Syncing latest repositories..."
                : isLive
                  ? `Live • Latest ${repos.length} updated repos from @${portfolioData.contact.githubUsername}`
                  : "Offline / cached repository preview"}
            </p>
          </div>
        </div>

        <a
          href={`${portfolioData.contact.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
        >
          <RefreshCw className="h-3 w-3 text-sky-400" />
          <span>View All on GitHub</span>
          <ExternalLink className="h-3 w-3 text-slate-400" />
        </a>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-xl border border-slate-800 bg-slate-900/60"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-800/80 bg-slate-900/55 p-4 transition-all hover:border-sky-400/45 hover:bg-slate-900/90"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="truncate font-mono text-sm font-semibold text-white group-hover:text-sky-300">
                    {repo.name}
                  </h4>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-sky-400" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {repo.description || "Repository on GitHub."}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-3 font-mono text-[11px] text-slate-400">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          languageColors[repo.language] ?? "bg-slate-400"
                        }`}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-400" />
                    {repo.stargazers_count}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                  <Clock className="h-3 w-3" />
                  {formatUpdatedDate(repo.updated_at)}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
