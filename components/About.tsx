"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { User, Cpu, GraduationCap, Layers, Rocket } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import GitHubActivityCard from "@/components/GitHubActivityCard";

const highlightIcons = [Cpu, GraduationCap, Layers, Rocket];

// About section highlighting Siva's background, interests, GenAI goals, and live GitHub activity
export default function About() {
  return (
    <section id="about" className="border-b border-slate-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
        >
          {/* Section Label */}
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
            <User className="h-3.5 w-3.5" />
            <span>01. About</span>
          </div>

          <h2 className="max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {portfolioData.about.heading}
          </h2>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {/* Bio & Focus Areas */}
            <div className="space-y-5 lg:col-span-7">
              {portfolioData.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-2">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                  Core Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {portfolioData.about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 2x2 Quick Highlight Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {portfolioData.about.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length];
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-5 transition-colors hover:border-slate-700"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-sky-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live GitHub Contribution Heatmap */}
          <Suspense
            fallback={
              <div className="mt-10 h-40 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1120]" />
            }
          >
            <GitHubActivityCard />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
}
