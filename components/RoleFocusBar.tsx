"use client";

import { SlidersHorizontal, Sparkles } from "lucide-react";
import { portfolioData, type RoleFocus } from "@/data/portfolio";
import { useRoleFocus } from "@/components/RoleFocusContext";

// Interview role switcher bar placed above Skills & Projects to highlight relevant skills and prioritize matching projects
export default function RoleFocusBar() {
  const { activeRole, setActiveRole, activeProfile } = useRoleFocus();

  return (
    <div className="border-b border-slate-800/60 bg-[#080d1a]/80 py-5">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Tailor Portfolio For:</span>
          </div>
          <p className="text-xs text-slate-400">{activeProfile.tagline}</p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Tailor portfolio for target role"
        >
          {portfolioData.roleFocusProfiles.map((profile) => {
            const isActive = activeRole === profile.role;
            return (
              <button
                key={profile.role}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveRole(profile.role as RoleFocus)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "border-sky-400/70 bg-sky-500/15 text-sky-200 shadow-[0_0_18px_rgba(56,189,248,0.2)]"
                    : "border-slate-800 bg-slate-900/75 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {isActive && profile.role !== "All Roles" && (
                  <Sparkles className="h-3 w-3 text-sky-400" />
                )}
                <span>{profile.role}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
