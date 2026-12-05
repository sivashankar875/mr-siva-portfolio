"use client";

import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Globe,
  Database,
  Wrench,
  Terminal,
} from "lucide-react";
import { portfolioData, type SkillCategory } from "@/data/portfolio";
import { useRoleFocus } from "@/components/RoleFocusContext";

const categoryIconMap: Record<SkillCategory["category"], typeof Code2> = {
  Programming: Code2,
  "ML / GenAI": BrainCircuit,
  "Full Stack": Globe,
  Databases: Database,
  Tools: Wrench,
};

// Skills section grouped by category with dynamic role-focus glow highlighting
export default function Skills() {
  const { activeRole, activeProfile } = useRoleFocus();
  const isTailored = activeRole !== "All Roles";
  const highlightedSet = new Set(activeProfile.highlightedSkills);

  return (
    <section id="skills" className="border-b border-slate-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
            <Terminal className="h-3.5 w-3.5" />
            <span>02. Skills</span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Tools & technologies I build with
            </h2>
            <p className="max-w-md text-xs text-slate-400 sm:text-sm">
              {isTailored
                ? `Highlighting core skills for ${activeRole}.`
                : "Organized across AI pipelines, full-stack web & mobile apps, vector storage, and analytics."}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portfolioData.skillCategories.map((group) => {
              const Icon = categoryIconMap[group.category];
              const hasMatch =
                isTailored &&
                group.skills.some((skill) => highlightedSet.has(skill));

              return (
                <div
                  key={group.category}
                  className={`flex flex-col rounded-2xl border bg-[#0b1120] p-6 transition-all ${
                    hasMatch
                      ? "border-sky-400/50 shadow-[0_0_24px_rgba(56,189,248,0.08)]"
                      : "border-slate-800/80 hover:border-sky-400/35"
                  }`}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {group.category}
                      </h3>
                    </div>
                  </div>

                  <p className="mb-4 text-xs leading-relaxed text-slate-400">
                    {group.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const matched = highlightedSet.has(skill);
                      return (
                        <span
                          key={skill}
                          className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-all ${
                            !isTailored
                              ? "border-slate-700/80 bg-slate-900/90 text-slate-200"
                              : matched
                                ? "border-sky-400/75 bg-sky-500/15 text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.22)]"
                                : "border-slate-800/70 bg-slate-950/60 text-slate-500 opacity-60"
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
