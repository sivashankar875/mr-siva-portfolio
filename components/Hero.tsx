"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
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
  Mic,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import LiveGitHubBadge from "@/components/LiveGitHubBadge";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

// Interactive lightweight particle/mesh canvas backdrop for the Hero
function InteractiveMeshBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const pointer = { x: -9999, y: -9999 };
    const nodes: Array<{ x: number; y: number; vx: number; vy: number }> = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      nodes.length = 0;
      const count = Math.min(36, Math.max(18, Math.floor(rect.width / 42)));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        });
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        // Draw subtle node dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.32)";
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.12})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect to mouse pointer
        const pdx = n.x - pointer.x;
        const pdy = n.y - pointer.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 160) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${(1 - pdist / 160) * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}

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

// 3D Tilt Glassmorphic Portrait Card with mouse-tracking parallax and animated gradient rim lighting
function PortraitTiltCard() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="relative"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* Animated gradient rim glow */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-purple-500/40 via-sky-500/30 to-cyan-400/40 blur-xl"
        />

        {/* Gradient border frame */}
        <div className="relative rounded-3xl bg-gradient-to-br from-purple-500/60 via-sky-400/40 to-cyan-400/60 p-[1.5px] shadow-2xl shadow-black/70">
          <div className="relative overflow-hidden rounded-[22px] bg-slate-950/90 backdrop-blur-xl">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/siva-portrait.png"
                alt={`${portfolioData.brand.fullName} (${portfolioData.brand.logo})`}
                fill
                priority
                sizes="(max-width: 1024px) 384px, 440px"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />

              {/* Soft dark radial & bottom edge blending into slate-950 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_48%,rgba(2,6,23,0.74)_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent"
              />
            </div>

            {/* Glass Caption Bar */}
            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-slate-700/60 bg-slate-950/80 px-4 py-3 backdrop-blur-md">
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
      </motion.div>
    </div>
  );
}

// Cinematic Hero section with particle mesh, 3D tilt portrait, spoken intro, and primary CTAs
export default function Hero() {
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [speakingIntro, setSpeakingIntro] = useState(false);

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

  const handleOpenAiTwin = () => {
    window.dispatchEvent(new CustomEvent("open-chat-widget"));
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800/60 bg-grid-pattern py-16 sm:py-24"
    >
      <InteractiveMeshBackdrop />

      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-purple-500/10 via-sky-500/15 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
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

            <RoleTypewriter />

            <p className="mt-4 text-base font-medium text-slate-200 sm:text-lg">
              {portfolioData.brand.tagline}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {portfolioData.hero.subheadline}
            </p>

            {/* Primary CTAs */}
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

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                Contact Me
              </a>

              <button
                type="button"
                onClick={handleOpenAiTwin}
                className="inline-flex items-center gap-2 rounded-xl border border-purple-400/40 bg-purple-500/15 px-4 py-3 text-sm font-semibold text-purple-200 transition-all hover:border-purple-400/70 hover:bg-purple-500/25"
              >
                <Mic className="h-4 w-4 text-cyan-300" />
                Talk to My AI Twin
              </button>
            </div>

            {/* Secondary Interview Helpers */}
            <div className="mt-3.5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggleIntro}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  speakingIntro
                    ? "border-cyan-400/70 bg-cyan-500/15 text-cyan-200"
                    : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                }`}
              >
                {speakingIntro ? (
                  <>
                    <Square className="h-3 w-3 fill-current text-cyan-300" />
                    <span>Stop Intro</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Hear Siva&apos;s Intro</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSummaryOpen((prev) => !prev)}
                aria-expanded={summaryOpen}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  summaryOpen
                    ? "border-indigo-400/60 bg-indigo-500/15 text-indigo-200"
                    : "border-indigo-400/30 bg-indigo-500/10 text-indigo-300 hover:border-indigo-400/60 hover:bg-indigo-500/20"
                }`}
              >
                <span>30-Second Recruiter Summary</span>
                {summaryOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Collapsible 30-Second Recruiter Summary Card */}
            <AnimatePresence initial={false}>
              {summaryOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 20 }}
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

          {/* Right Column: 3D Tilt Studio-Lit Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <PortraitTiltCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
