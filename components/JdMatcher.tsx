"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileSearch, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { portfolioData, type RoleFocus } from "@/data/portfolio";
import { useRoleFocus } from "@/components/RoleFocusContext";

const SAMPLE_DA_JD = `We are hiring a Data Analyst Intern to clean messy datasets, write SQL queries, perform Exploratory Data Analysis (EDA) in Python and Microsoft Excel (PivotTables, PivotCharts), and build dashboards with clear business recommendations.`;

interface MatchResult {
  score: number;
  matchedSkills: string[];
  matchedProjects: Array<{ id: string; title: string; caseStudySlug?: string }>;
  detectedRole: RoleFocus;
  summarySentences: [string, string, string];
}

// Client-side JD Matcher: extracts keywords, scores portfolio fit, and syncs RoleFocusContext
export default function JdMatcher() {
  const [jdText, setJdText] = useState("");
  const { setActiveRole } = useRoleFocus();

  const allSkills = useMemo(() => {
    const set = new Set<string>();
    portfolioData.skillCategories.forEach((cat) =>
      cat.skills.forEach((s) => set.add(s))
    );
    return Array.from(set);
  }, []);

  const matchResult = useMemo<MatchResult | null>(() => {
    const raw = jdText.trim().toLowerCase();
    if (raw.length < 15) return null;

    // Match skills from data/portfolio.ts using keyword & token overlap
    const matchedSkills = allSkills.filter((skill) => {
      const normalized = skill.toLowerCase();
      if (raw.includes(normalized)) return true;
      const tokens = normalized
        .split(/[\s/()&,]+/)
        .filter((t) => t.length >= 3 && t !== "and" && t !== "the");
      return tokens.some((tok) => raw.includes(tok));
    });

    // Match projects whose stack/problem/title overlaps with JD
    const matchedProjects = portfolioData.projects
      .filter((proj) => {
        const hay = `${proj.title} ${proj.subtitle} ${proj.techStack.join(" ")}`.toLowerCase();
        const overlap = proj.techStack.some((t) =>
          raw.includes(t.toLowerCase().split(" ")[0])
        );
        return overlap || raw.includes(proj.category.toLowerCase().split(" ")[0]);
      })
      .map((p) => ({
        id: p.id,
        title: p.title,
        caseStudySlug: p.caseStudySlug,
      }));

    // Detect best role focus
    let detectedRole: RoleFocus = "All";
    if (/\b(sql|excel|pivottable|eda|analyst|analytics|dashboard)\b/.test(raw)) {
      detectedRole = "Data & ML";
    } else if (/\b(rag|llm|genai|agent|chromadb|embedding|groq)\b/.test(raw)) {
      detectedRole = "GenAI / AI Agents";
    } else if (/\b(react|next|typescript|flutter|frontend|full[- ]stack)\b/.test(raw)) {
      detectedRole = "Full Stack";
    }

    const denominator = Math.max(4, Math.min(10, matchedSkills.length + 2));
    const score = Math.min(
      96,
      Math.max(25, Math.round((matchedSkills.length / denominator) * 100))
    );

    const topSkillsText =
      matchedSkills.slice(0, 5).join(", ") || "Python, SQL, and data analysis";
    const topProjectsText =
      matchedProjects
        .slice(0, 2)
        .map((p) => p.title)
        .join(" and ") || "DecodeLabs Data Analytics and NEXUS";

    const summarySentences: [string, string, string] = [
      `I am ${portfolioData.brand.fullName}, an Integrated M.Tech student at VIT Bhopal with hands-on experience matching ${matchedSkills.length} key skills in your JD, including ${topSkillsText}.`,
      `I have applied these capabilities across ${topProjectsText}, turning raw datasets and APIs into clean pipelines, dashboards, and usable software.`,
      `My background across DecodeLabs, FlyRank AI, and Anmeda Systems prepares me to contribute quickly while continuing to deliver measurable, data-driven outcomes.`,
    ];

    return {
      score,
      matchedSkills,
      matchedProjects,
      detectedRole,
      summarySentences,
    };
  }, [allSkills, jdText]);

  return (
    <section
      id="jd-matcher"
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
            <FileSearch className="h-3.5 w-3.5" />
            <span>Recruiter Tool • JD Matcher</span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Paste a Job Description to check fit
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Runs 100% client-side against <code>data/portfolio.ts</code> —
                extracts matching skills, relevant projects, and a 3-sentence
                tailored summary.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setJdText(SAMPLE_DA_JD);
                setActiveRole("Data & ML");
              }}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-sky-400/35 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Load Sample Data Analyst JD
            </button>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Input Box */}
            <div className="lg:col-span-5">
              <label
                htmlFor="jd-input"
                className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400"
              >
                Job Description Text
              </label>
              <textarea
                id="jd-input"
                rows={8}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste a Data Analyst, GenAI Engineer, or Full Stack JD here..."
                className="w-full rounded-2xl border border-slate-800 bg-[#0b1120] p-4 text-xs leading-relaxed text-white placeholder-slate-500 outline-none focus:border-sky-400/60"
              />
              {matchResult && matchResult.detectedRole !== "All" && (
                <button
                  type="button"
                  onClick={() => setActiveRole(matchResult.detectedRole)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-200 transition-colors hover:bg-indigo-500/25"
                >
                  Apply &ldquo;{matchResult.detectedRole}&rdquo; Filter to Skills &amp; Projects
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Output Card */}
            <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6 lg:col-span-7">
              {!matchResult ? (
                <div className="flex h-full min-h-[200px] flex-col items-center justify-center text-center text-xs text-slate-400">
                  <FileSearch className="mb-2 h-8 w-8 text-slate-600" />
                  <p>
                    Paste at least a sentence of a job description (or click{" "}
                    <span className="text-sky-300">Load Sample Data Analyst JD</span>)
                    to see matched skills, projects, and a tailored summary.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Keyword Alignment Score
                      </p>
                      <p className="text-3xl font-bold text-emerald-300">
                        {matchResult.score}%
                      </p>
                    </div>
                    <span className="rounded-full border border-sky-400/35 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300">
                      Detected Focus: {matchResult.detectedRole}
                    </span>
                  </div>

                  {/* Matched Skills */}
                  <div>
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Matched Skills ({matchResult.matchedSkills.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {matchResult.matchedSkills.length > 0 ? (
                        matchResult.matchedSkills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-200"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-500">
                          No direct keyword matches yet — try pasting technical requirements.
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Matched Projects */}
                  {matchResult.matchedProjects.length > 0 && (
                    <div>
                      <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Relevant Projects
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {matchResult.matchedProjects.map((proj) =>
                          proj.caseStudySlug ? (
                            <Link
                              key={proj.id}
                              href={`/projects/${proj.caseStudySlug}`}
                              className="rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
                            >
                              {proj.title} (Case Study →)
                            </Link>
                          ) : (
                            <span
                              key={proj.id}
                              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200"
                            >
                              {proj.title}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {/* 3-Sentence Tailored Summary */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-indigo-400">
                      Tailored 3-Sentence Summary
                    </p>
                    <p className="text-xs leading-relaxed text-slate-200">
                      {matchResult.summarySentences.join(" ")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
