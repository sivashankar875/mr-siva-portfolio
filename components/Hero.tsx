"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Mail,
  Terminal,
  Volume2,
  Square,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import LiveGitHubBadge from "@/components/LiveGitHubBadge";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

// Smooth cycling typewriter for Hero role phrases
function RoleTypewriter() {
  const phrases = portfolioData.hero.typewriterRoles;
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIdx];

    if (!deleting && charIdx === currentPhrase.length) {
      const pauseTimer = setTimeout(() => setDeleting(true), 1700);
      return () => clearTimeout(pauseTimer);
    }

    if (deleting && charIdx === 0) {
      const nextTimer = setTimeout(() => {
        setDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % phrases.length);
      }, 260);
      return () => clearTimeout(nextTimer);
    }

    const speed = deleting ? 28 : 52;
    const tickTimer = setTimeout(() => {
      setCharIdx((prev) => prev + (deleting ? -1 : 1));
    }, speed);

    return () => clearTimeout(tickTimer);
  }, [charIdx, deleting, phraseIdx, phrases]);

  return (
    <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-[#0b1120]/90 px-3.5 py-2 font-mono text-xs text-sky-300 sm:text-sm">
      <Terminal className="h-3.5 w-3.5 shrink-0 text-sky-400" />
      <span>{phrases[phraseIdx].slice(0, charIdx)}</span>
      <span
        aria-hidden="true"
        className="inline-block h-4 w-0.5 animate-pulse bg-sky-400"
      />
    </div>
  );
}

// Hero section featuring identity, cycling typewriter, spoken intro, Live GitHub badge, and studio-lit portrait card
export default function Hero() {
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [speakingIntro, setSpeakingIntro] = useState(false);

  // Stop speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleIntro = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    if (speakingIntro) {
      window.speechSynthesis.cancel();
      setSpeakingIntro(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      portfolioData.mindsetAndPersona.introSpeech
    );
    utterance.rate = 1.02;
    utterance.pitch = 1.0;
    utterance.onend = () => setSpeakingIntro(false);
    utterance.onerror = () => setSpeakingIntro(false);
    setSpeakingIntro(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800/60 bg-grid-pattern py-16 sm:py-24"
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-purple-500/10 via-sky-500/15 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Text, Typewriter, CTAs & Recruiter Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            {/* Top badges row */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                {portfolioData.hero.eyebrow}
              </span>

              <Suspense
                fallback={
                  <span className="inline-flex items-center rounded-full border border-slate-800 bg-slate-900/70 px-3.5 py-1.5 text-xs font-mono text-slate-400">
                    Loading GitHub...
                  </span>
                }
              >
                <LiveGitHubBadge />
              </Suspense>
            </div>

            {/* Name & Headline */}
            <p className="mb-2 font-mono text-sm uppercase tracking-[0.2em] text-sky-400">
              {portfolioData.brand.fullName} • {portfolioData.brand.logo}
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              {portfolioData.hero.headlinePrefix}{" "}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                {portfolioData.hero.headlineHighlight}
              </span>{" "}
              {portfolioData.hero.headlineSuffix}
            </h1>

            {/* Cycling Role Typewriter */}
            <RoleTypewriter />

            <p className="mt-4 text-base font-medium text-slate-200 sm:text-lg">
              {portfolioData.brand.tagline}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {portfolioData.hero.subheadline}
            </p>

            {/* Primary Actions + Hear Siva's Intro + Recruiter Toggle */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400"
              >
                {portfolioData.hero.primaryCta}
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={portfolioData.brand.resumeUrl}
                download="Resumemain.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800"
              >
                <Download className="h-4 w-4 text-sky-400" />
                {portfolioData.hero.secondaryCta}
              </a>

              <button
                type="button"
                onClick={handleToggleIntro}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                  speakingIntro
                    ? "border-cyan-400/70 bg-cyan-500/15 text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.2)]"
                    : "border-purple-400/35 bg-purple-500/10 text-purple-200 hover:border-purple-400/65 hover:bg-purple-500/20"
                }`}
              >
                {speakingIntro ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current text-cyan-300" />
                    <span>Stop Intro</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-cyan-300" />
                    <span>Hear Siva&apos;s Intro</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSummaryOpen((prev) => !prev)}
                aria-expanded={summaryOpen}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                  summaryOpen
                    ? "border-indigo-400/60 bg-indigo-500/15 text-indigo-200"
                    : "border-indigo-400/30 bg-indigo-500/10 text-indigo-300 hover:border-indigo-400/60 hover:bg-indigo-500/20"
                }`}
              >
                <span>30-Second Recruiter Summary</span>
                {summaryOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Collapsible 30-Second Recruiter Summary Card */}
            <AnimatePresence initial={false}>
              {summaryOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-2xl border border-indigo-400/30 bg-[#0b1224]/95 p-5 shadow-xl shadow-indigo-950/30 sm:p-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <div>
                        <h2 className="text-base font-semibold text-white">
                          {portfolioData.recruiterSummary.title}
                        </h2>
                        <p className="text-xs text-slate-400">
                          {portfolioData.recruiterSummary.subtitle}
                        </p>
                      </div>
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                        {portfolioData.recruiterSummary.targetRole}
                      </span>
                    </div>

                    <ul className="grid gap-3 sm:grid-cols-2">
                      {portfolioData.recruiterSummary.bullets.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                          <div className="text-xs leading-relaxed text-slate-300">
                            <span className="font-semibold text-white">
                              {item.label}:{" "}
                            </span>
                            {item.text}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-slate-400">
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-slate-400" />
                GitHub
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-slate-400" />
                LinkedIn
              </a>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                {portfolioData.contact.email}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Studio-Lit Glassmorphic Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              {/* Subtle purple-to-cyan outer glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-purple-500/30 via-sky-500/20 to-cyan-400/30 opacity-75 blur-xl"
              />

              {/* Gradient border frame */}
              <div className="relative rounded-3xl bg-gradient-to-br from-purple-500/45 via-slate-700/40 to-cyan-400/45 p-[1px] shadow-2xl shadow-black/60">
                <div className="relative overflow-hidden rounded-[23px] bg-slate-950/90 backdrop-blur-xl">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src="/siva-portrait.png"
                      alt={`${portfolioData.brand.fullName} (${portfolioData.brand.logo})`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 384px, 440px"
                      className="object-cover object-top"
                    />

                    {/* Soft dark radial & bottom edge blending into slate-950 */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_48%,rgba(2,6,23,0.72)_100%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"
                    />
                  </div>

                  {/* Subtle Glass Caption Bar */}
                  <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-slate-700/60 bg-slate-950/75 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {portfolioData.brand.fullName}
                        </p>
                        <p className="font-mono text-[11px] text-cyan-300">
                          {portfolioData.brand.goal} • VIT Bhopal
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Open to Roles
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
