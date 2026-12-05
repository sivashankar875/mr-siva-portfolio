import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Notes — ${portfolioData.brand.logo}`,
  description:
    "Technical notes and analytical outlines by G Sivashankar (SQL, Data Analytics, and GenAI).",
};

export default function NotesPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-sky-400" />
          Back to Portfolio
        </Link>

        <header className="mt-8 border-b border-slate-800/80 pb-6">
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Engineering &amp; Analytics Notes</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Notes &amp; Outlines
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Concise study notes on SQL, data cleaning, and GenAI engineering.
          </p>
        </header>

        <main className="mt-10 space-y-6">
          {portfolioData.notes.map((note) => (
            <article
              key={note.slug}
              className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6 sm:p-8"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono text-[11px] text-sky-300">
                  {note.tag}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {note.status}
                </span>
              </div>

              <h2 className="text-xl font-bold text-white sm:text-2xl">
                {note.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {note.summary}
              </p>

              <div className="mt-5 space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Outline
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  {note.outline.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {note.codeSnippet && (
                <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950 p-4">
                  <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase text-indigo-400">
                    <Code2 className="h-3.5 w-3.5" />
                    Reference Query
                  </p>
                  <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
                    <code>{note.codeSnippet}</code>
                  </pre>
                </div>
              )}
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
