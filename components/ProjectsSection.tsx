"use client";

import { useMemo, useState, Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FolderGit2,
  GitBranch,
  ExternalLink,
  Globe,
  Sparkles,
  Mic,
  FileText,
  TrendingUp,
} from "lucide-react";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { GitHubIcon } from "@/components/SocialIcons";
import ArchitectureModal from "@/components/ArchitectureModal";
import LiveGitHubRepos from "@/components/LiveGitHubRepos";
import { useRoleFocus } from "@/components/RoleFocusContext";

type FilterOption = "All" | ProjectCategory;

const filterCategories: FilterOption[] = [
  "All",
  "GenAI / ML",
  "Full Stack / Mobile",
  "Data Analytics",
];

// Featured projects section with category filters, role-focus sorting, and dual-tab Architecture Modal
export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const { activeRole, activeProfile } = useRoleFocus();

  const filteredProjects = useMemo(() => {
    const allProjects: ProjectItem[] = portfolioData.projects;
    const base =
      activeCategory === "All"
        ? allProjects
        : allProjects.filter((project) => project.category === activeCategory);

    // Sort matching projects first when a specific Role Focus is selected
    const order = activeProfile.priorityProjectIds;
    return [...base].sort((a, b) => {
      const idxA = order.indexOf(a.id);
      const idxB = order.indexOf(b.id);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });
  }, [activeCategory, activeProfile.priorityProjectIds]);

  const topPriorityId =
    activeRole !== "All" ? activeProfile.priorityProjectIds[0] : null;

  return (
    <section id="projects" className="border-b border-slate-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
        >
          {/* Section Header */}
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>03. Projects</span>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Case studies & interactive architectures
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Filter by domain and open{" "}
                <span className="text-sky-300">View Architecture</span> to inspect
                the system flow or live query/config preview.
                {activeRole !== "All" && (
                  <span className="ml-1.5 font-mono text-xs text-emerald-300">
                    (Sorted for {activeRole})
                  </span>
                )}
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {filterCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                      isActive
                        ? "border-sky-400/60 bg-sky-500/15 text-sky-300 shadow-sm shadow-sky-500/10"
                        : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Case-Study Project Cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => {
              const isTopRoleMatch = topPriorityId === project.id;
              return (
                <article
                  key={project.id}
                  className={`flex flex-col rounded-2xl border bg-[#0b1120] p-6 transition-all ${
                    isTopRoleMatch
                      ? "border-sky-400/60 shadow-[0_0_24px_rgba(56,189,248,0.12)]"
                      : "border-slate-800/80 hover:border-sky-400/35"
                  }`}
                >
                  {/* Card Top Meta */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.caseStudySlug && (
                        <span className="rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                          Case Study
                        </span>
                      )}
                      {isTopRoleMatch && (
                        <span className="rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                          Top {activeRole} Match
                        </span>
                      )}
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] text-indigo-300">
                          <Sparkles className="h-3 w-3" />
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {project.subtitle}
                  </p>

                  {/* Measurable Impact Line */}
                  <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-950/15 px-3.5 py-2.5">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-300">
                      <TrendingUp className="h-3.5 w-3.5" />
                      Impact: {project.impact.metric}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {project.impact.outcome}
                    </p>
                  </div>

                  {/* Structured Case Study Fields */}
                  <dl className="mt-5 space-y-3 text-xs leading-relaxed">
                    <div className="rounded-xl border border-slate-800/70 bg-slate-900/45 p-3">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Problem
                      </dt>
                      <dd className="mt-1 text-slate-300">{project.problem}</dd>
                    </div>

                    <div className="rounded-xl border border-slate-800/70 bg-slate-900/45 p-3">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        What I Built
                      </dt>
                      <dd className="mt-1 text-slate-300">
                        {project.whatIBuilt}
                      </dd>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-800/70 bg-slate-900/45 p-3">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          My Role
                        </dt>
                        <dd className="mt-1 text-slate-300">{project.myRole}</dd>
                      </div>
                      <div className="rounded-xl border border-slate-800/70 bg-slate-900/45 p-3">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                          Result
                        </dt>
                        <dd className="mt-1 text-slate-300">{project.result}</dd>
                      </div>
                    </div>
                  </dl>

                  {/* Tech Stack */}
                  <div className="mt-5">
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Architecture Flow Preview Strip */}
                  <div className="mt-5 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5">
                    <p className="font-mono text-[11px] text-slate-400">
                      <span className="text-sky-400">Pipeline:</span>{" "}
                      {project.architectureSummary}
                    </p>
                  </div>

                  {/* Action Links Footer */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
                    {project.caseStudySlug && (
                      <Link
                        href={`/projects/${project.caseStudySlug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/40 transition-all hover:bg-emerald-500/25"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Case Study
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500/15 px-3.5 py-2 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/40 transition-all hover:bg-sky-500/25"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      View Architecture
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("open-chat-widget", {
                            detail: {
                              projectId: project.id,
                              projectTitle: project.title,
                            },
                          })
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-purple-400/35 bg-purple-500/10 px-3.5 py-2 text-xs font-semibold text-purple-200 transition-all hover:border-purple-400/65 hover:bg-purple-500/20"
                    >
                      <Mic className="h-3.5 w-3.5 text-cyan-300" />
                      Hear Siva Explain
                    </button>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        Live Demo
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-xs text-slate-500"
                        title="Add liveUrl in /data/portfolio.ts when deployed"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        Live URL via Repo
                      </span>
                    )}

                    {project.githubLinks.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{repo.label}</span>
                        <ExternalLink className="h-3 w-3 text-slate-400" />
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Live Dynamic GitHub Repositories Feed */}
          <Suspense
            fallback={
              <div className="mt-14 h-48 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1120]" />
            }
          >
            <LiveGitHubRepos />
          </Suspense>
        </motion.div>
      </div>

      {/* Dual-Tab Interactive Architecture Modal */}
      <ArchitectureModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
