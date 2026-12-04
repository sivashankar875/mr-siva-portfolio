"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon } from "@/components/SocialIcons";

interface GitHubState {
  repos: number;
  isLive: boolean;
  loading: boolean;
}

// Fetches live public repository count from GitHub API with graceful fallback
export default function LiveGitHubBadge() {
  const [stats, setStats] = useState<GitHubState>({
    repos: portfolioData.hero.fallbackRepoCount,
    isLive: false,
    loading: true,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubStats() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${portfolioData.contact.githubUsername}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("GitHub API returned non-200");
        const data = (await res.json()) as { public_repos?: number };

        if (typeof data.public_repos === "number") {
          setStats({
            repos: data.public_repos,
            isLive: true,
            loading: false,
          });
          return;
        }
        throw new Error("Missing public_repos field");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        // Fall back gracefully when offline or rate-limited
        setStats({
          repos: portfolioData.hero.fallbackRepoCount,
          isLive: false,
          loading: false,
        });
      }
    }

    fetchGitHubStats();
    return () => controller.abort();
  }, []);

  return (
    <a
      href={portfolioData.contact.github}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-all hover:border-sky-400/50 hover:bg-slate-800/90"
    >
      <span className="relative flex h-2 w-2">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
            stats.isLive ? "bg-emerald-400" : "bg-sky-400"
          }`}
        />
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            stats.isLive ? "bg-emerald-400" : "bg-sky-400"
          }`}
        />
      </span>
      <GitHubIcon className="h-3.5 w-3.5 text-slate-300" />
      <span className="font-mono">
        {stats.loading
          ? "Syncing GitHub..."
          : `${stats.repos} Public Repos${stats.isLive ? " • Live" : ""}`}
      </span>
    </a>
  );
}
