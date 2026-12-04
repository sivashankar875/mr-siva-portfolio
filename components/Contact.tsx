"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ExternalLink, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

// Contact section with one-click copy-email button and direct GitHub/LinkedIn links
export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${portfolioData.contact.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-[#0d152a] via-[#0b1120] to-[#080d1a] p-8 sm:p-12"
        >
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
              <Mail className="h-3.5 w-3.5" />
              <span>05. Contact</span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s build intelligent products together.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {portfolioData.brand.availability}. Feel free to reach out for
              GenAI engineering internships, full-stack collaborations, or
              technical interviews.
            </p>

            {/* Primary Email Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400"
              >
                <Send className="h-4 w-4" />
                Email Me
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">
                      Copied {portfolioData.contact.email}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-sky-400" />
                    <span>{portfolioData.contact.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Cards */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-4 transition-colors hover:border-sky-400/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 group-hover:text-white">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">GitHub</p>
                    <p className="font-mono text-xs text-slate-400">
                      @{portfolioData.contact.githubUsername}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-500 transition-colors group-hover:text-sky-400" />
              </a>

              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-4 transition-colors hover:border-sky-400/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 group-hover:text-white">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">LinkedIn</p>
                    <p className="font-mono text-xs text-slate-400">
                      G Sivashankar
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-500 transition-colors group-hover:text-sky-400" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
