import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Database,
  Sparkles,
  Code2,
  Lightbulb,
  Target,
  TrendingUp,
  ExternalLink,
  Image as ImageIcon,
  Calendar,
  UserCheck,
} from "lucide-react";
import { portfolioData, type CaseStudy } from "@/data/portfolio";
import { GitHubIcon } from "@/components/SocialIcons";

export function generateStaticParams() {
  return portfolioData.caseStudies.map((cs) => ({
    slug: cs.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = portfolioData.caseStudies.find((cs) => cs.slug === slug);

  if (!study) {
    return {
      title: `Case Study Not Found — ${portfolioData.brand.logo}`,
    };
  }

  return {
    title: `${study.title} | ${portfolioData.brand.logo}`,
    description: study.problem,
    openGraph: {
      title: `${study.title} — Data Analyst Case Study`,
      description: study.problem,
      type: "article",
    },
  };
}

function getCaseStudy(slug: string): CaseStudy | undefined {
  return portfolioData.caseStudies.find((cs) => cs.slug === slug);
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-sky-400" />
          Back to Portfolio
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-slate-800/80 pb-8">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Case Study
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-300">
              <UserCheck className="h-3.5 w-3.5 text-sky-400" />
              {study.role}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 font-mono text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-indigo-400" />
              {study.timeframe}
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {study.title}
          </h1>

          {/* Stack Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={study.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              View Repository
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </a>
            {study.links.demo && (
              <a
                href={study.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500/20"
              >
                Related Link / Project 2
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Full Data Analyst Workflow */}
        <main className="mt-10 space-y-6">
          <section className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6">
            <h2 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
              <Target className="h-4 w-4" />
              1. Business / User Problem
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {study.problem}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6">
            <h2 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
              <Database className="h-4 w-4" />
              2. Data Source
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {study.dataSource}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6">
            <h2 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
              <Sparkles className="h-4 w-4" />
              3. Data Cleaning & Preparation
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {study.cleaning}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6">
            <h2 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
              <Code2 className="h-4 w-4" />
              4. Analysis Method (SQL / Python / Tools)
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {study.methodSQLPython}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6">
            <h2 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-400">
              <Lightbulb className="h-4 w-4" />
              5. Key Insights
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {study.keyInsights.map((insight, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span className="leading-relaxed">{insight}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6">
              <h2 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
                <Target className="h-4 w-4" />
                6. Recommendation
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                {study.recommendation}
              </p>
            </section>

            <section className="rounded-2xl border border-emerald-500/25 bg-emerald-950/15 p-6">
              <h2 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                <TrendingUp className="h-4 w-4" />
                7. Measurable Result
              </h2>
              <p className="text-sm leading-relaxed text-slate-200">
                {study.measurableResult}
              </p>
            </section>
          </div>

          <section className="rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6">
            <h2 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              <ImageIcon className="h-4 w-4" />
              Screenshots & Dashboard Previews
            </h2>
            {study.screenshots.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {study.screenshots.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${study.title} screenshot`}
                    className="rounded-xl border border-slate-800 object-cover"
                  />
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-4 font-mono text-xs text-slate-400">
                TODO(Siva): Add dashboard/app screenshots in{" "}
                <code>/public/case-studies/</code> and list their paths in{" "}
                <code>data/portfolio.ts</code>.
              </p>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
