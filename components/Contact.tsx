"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  ExternalLink,
  Send,
  CheckCircle2,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

// Contact section with interactive message form, mailto fallback, copy-email button, and social links
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState("GenAI Engineer Role / Internship");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${portfolioData.contact.email}`;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${inquiryType} — from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name || "Not provided"}\nEmail: ${email || "Not provided"}\nInquiry Type: ${inquiryType}\n\nMessage:\n${message || ""}`
    );
    return `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-[#0d152a] via-[#0b1120] to-[#080d1a] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Details & Links */}
            <div className="lg:col-span-6">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
                <Mail className="h-3.5 w-3.5" />
                <span>05. Contact</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s build intelligent products together.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {portfolioData.brand.availability}. Feel free to send a note
                directly here or reach out via email, GitHub, or LinkedIn.
              </p>

              {/* Copy Email + Mailto */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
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

                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-3 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500/20"
                >
                  <Mail className="h-4 w-4" />
                  Open Email App
                </a>
              </div>

              {/* Social Cards */}
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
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
                      <p className="text-sm font-semibold text-white">
                        LinkedIn
                      </p>
                      <p className="font-mono text-xs text-slate-400">
                        G Sivashankar
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500 transition-colors group-hover:text-sky-400" />
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Direct Message Form */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-950/70 p-5 sm:p-6 lg:col-span-6">
              <h3 className="text-base font-semibold text-white">
                Send a Quick Message
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Draft an inquiry below for instant preview & one-click email dispatch.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div className="space-y-3 text-xs leading-relaxed text-slate-200">
                      <p className="text-sm font-semibold text-white">
                        Message prepared, {name}!
                      </p>
                      <p>
                        Your inquiry regarding{" "}
                        <span className="font-medium text-emerald-300">
                          {inquiryType}
                        </span>{" "}
                        is ready. Click below to launch your email client
                        pre-addressed to{" "}
                        <span className="font-mono">{portfolioData.contact.email}</span>
                        , or send another note.
                      </p>
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Dispatch via Email App
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setName("");
                            setEmail("");
                            setMessage("");
                          }}
                          className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
                        >
                          Send Another
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter / Founder Name"
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400/60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-role"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                    >
                      Role / Inquiry Type
                    </label>
                    <select
                      id="contact-role"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-xs text-white outline-none focus:border-sky-400/60"
                    >
                      <option value="GenAI Engineer Role / Internship">
                        GenAI Engineer Role / Internship
                      </option>
                      <option value="Full Stack Developer Role">
                        Full Stack Developer Role
                      </option>
                      <option value="Data Analytics / ML Collaboration">
                        Data Analytics / ML Collaboration
                      </option>
                      <option value="Freelance / Project Inquiry">
                        Freelance / Project Inquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share role details, interview timeline, or project idea..."
                      className="w-full resize-none rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400/60"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-rose-400" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </button>

                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-sky-300"
                    >
                      Or open directly in email client →
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
