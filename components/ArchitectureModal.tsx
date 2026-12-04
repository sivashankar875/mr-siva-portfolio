"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowDown, Cpu, Layers } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

// Interactive modal rendering a step-by-step system architecture pipeline for a selected project
export default function ArchitectureModal({
  project,
  onClose,
}: ArchitectureModalProps) {
  // Close modal on Escape key
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="architecture-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1120] shadow-2xl shadow-black/60"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-6 py-5">
              <div>
                <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sky-400">
                  <Layers className="h-3.5 w-3.5" />
                  <span>System Architecture • {project.category}</span>
                </div>
                <h3
                  id="architecture-modal-title"
                  className="text-xl font-bold text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {project.architectureSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
                aria-label="Close architecture modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step-by-step Pipeline Body */}
            <div className="overflow-y-auto px-6 py-6">
              <div className="space-y-3">
                {project.architectureSteps.map((node, index) => (
                  <div key={node.step}>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-4 transition-colors hover:border-sky-400/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 font-mono text-xs font-bold text-sky-400 ring-1 ring-sky-400/30">
                            0{node.step}
                          </span>
                          <h4 className="text-sm font-semibold text-white">
                            {node.title}
                          </h4>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                          <Cpu className="h-3 w-3" />
                          {node.tech}
                        </span>
                      </div>
                      <p className="mt-2.5 pl-10 text-xs leading-relaxed text-slate-300">
                        {node.detail}
                      </p>
                    </div>

                    {index < project.architectureSteps.length - 1 && (
                      <div className="flex justify-center py-1">
                        <ArrowDown className="h-4 w-4 text-sky-400/60" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/60 px-6 py-3.5">
              <span className="text-xs text-slate-400">
                Press <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]">Esc</kbd> to close
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-slate-800 px-4 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-slate-700"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
