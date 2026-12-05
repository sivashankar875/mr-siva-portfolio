"use client";

import { motion } from "framer-motion";
import { Briefcase, ExternalLink, Award, TrendingUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

// Proof-of-Work internship cards highlighting DecodeLabs, FlyRank AI, and Anmeda Systems
export default function ExperienceSection() {
  return (
    <section
      id="experience"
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
            <Briefcase className="h-3.5 w-3.5" />
            <span>Proof of Work • Internships</span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Internship Experience & Deliverables
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Hands-on industry experience across Data Analytics, Machine
                Learning, and Server Engineering.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {portfolioData.internships.map((intern) => (
              <article
                key={intern.id}
                className="flex flex-col rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6 transition-all hover:border-sky-400/35"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
                    {intern.company}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {intern.timeframe}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">{intern.role}</h3>

                {/* Impact Highlight */}
                <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-300">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {intern.impact.metric}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {intern.impact.outcome}
                  </p>
                </div>

                {/* What I Shipped */}
                <div className="mt-4 flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    What I Shipped
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {intern.whatIShipped}
                  </p>
                </div>

                {/* Tools */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {intern.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-slate-700/80 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Link / Certificate Slot */}
                <div className="mt-5 border-t border-slate-800/80 pt-3.5">
                  {intern.proofLink ? (
                    <a
                      href={intern.proofLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-300 transition-colors hover:text-sky-200"
                    >
                      <Award className="h-3.5 w-3.5" />
                      View Proof of Work
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                      <Award className="h-3.5 w-3.5 text-slate-500" />
                      {intern.certificateNote}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
