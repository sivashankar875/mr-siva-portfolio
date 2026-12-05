"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  CheckCircle2,
  BookOpen,
  Award,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

// Education & Milestones section highlighting VIT Bhopal degree and key engineering milestones
export default function Education() {
  return (
    <section
      id="education"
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
            <GraduationCap className="h-3.5 w-3.5" />
            <span>04. Education & Milestones</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Academic foundation & project milestones
          </h2>

          {/* Degree Cards */}
          <div className="mt-10 space-y-6">
            {portfolioData.education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-start">
                  <div>
                    <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                      {edu.status}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-sky-300">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-slate-400 sm:text-right">
                    <span className="font-mono text-slate-300">{edu.period}</span>
                    <span className="inline-flex items-center gap-1 sm:justify-end">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                  {/* Academic Highlights */}
                  <div className="lg:col-span-7">
                    <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                      Focus & Highlights
                    </p>
                    <ul className="space-y-3">
                      {edu.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Relevant Coursework */}
                  <div className="lg:col-span-5">
                    <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-400">
                      <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Compact Certifications & Milestones Grid */}
          <div className="mt-10">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-300">
              <Award className="h-4 w-4 text-sky-400" />
              <span>Certifications & Milestones</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {portfolioData.milestones.map((milestone) => (
                <div
                  key={milestone.title}
                  className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-5 transition-colors hover:border-sky-400/35"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                      {milestone.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {milestone.date}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white sm:text-base">
                    {milestone.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-sky-400/90">
                    {milestone.issuer}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {milestone.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
