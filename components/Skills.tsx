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

const categoryIconMap: Record<SkillCategory["category"], typeof Code2> = {
  Programming: Code2,
  "ML / GenAI": BrainCircuit,
  "Full Stack": Globe,
  Databases: Database,
  Tools: Wrench,
};

// Skills section grouped by Programming, ML / GenAI, Full Stack, Databases, and Tools
export default function Skills() {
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
            <span>02. Technical Skills</span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Tools & technologies I build with
            </h2>
            <p className="max-w-md text-xs text-slate-400 sm:text-sm">
              Organized across AI pipelines, full-stack web & mobile apps, vector storage, and analytics.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portfolioData.skillCategories.map((group) => {
              const Icon = categoryIconMap[group.category];
              return (
                <div
                  key={group.category}
                  className="flex flex-col rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6 transition-all hover:border-sky-400/35"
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
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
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
