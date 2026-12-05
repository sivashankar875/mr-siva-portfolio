"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  CornerDownLeft,
  ArrowRight,
  Copy,
  Check,
  Download,
  ExternalLink,
  MessageSquareText,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

interface PaletteAction {
  id: string;
  label: string;
  group: "Navigate" | "Quick Actions" | "Links";
  keywords: string;
  onSelect: () => void;
  icon: "nav" | "copy" | "download" | "github" | "linkedin" | "chat";
}

// Ctrl+K / Cmd+K Command Palette for quick section jumps, resume download, email copy, and links
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const jumpTo = useCallback(
    (hash: string) => {
      closePalette();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = hash;
      }
    },
    [closePalette]
  );

  const actions = useMemo<PaletteAction[]>(
    () => [
      {
        id: "nav-hero",
        label: "Jump to Top / Hero",
        group: "Navigate",
        keywords: "hero home top summary",
        icon: "nav",
        onSelect: () => jumpTo("#hero"),
      },
      {
        id: "nav-about",
        label: "Jump to About",
        group: "Navigate",
        keywords: "about bio interests",
        icon: "nav",
        onSelect: () => jumpTo("#about"),
      },
      {
        id: "nav-skills",
        label: "Jump to Skills",
        group: "Navigate",
        keywords: "skills stack python nextjs chromadb",
        icon: "nav",
        onSelect: () => jumpTo("#skills"),
      },
      {
        id: "nav-projects",
        label: "Jump to Projects",
        group: "Navigate",
        keywords: "projects nexus cybertech bhoomiq decodelabs agri360",
        icon: "nav",
        onSelect: () => jumpTo("#projects"),
      },
      {
        id: "nav-experience",
        label: "Jump to Experience (Proof of Work)",
        group: "Navigate",
        keywords: "experience internships decodelabs flyrank anmeda",
        icon: "nav",
        onSelect: () => jumpTo("#experience"),
      },
      {
        id: "nav-analytics-lab",
        label: "Jump to Live Analytics Lab",
        group: "Navigate",
        keywords: "analytics lab recharts dashboard sql agri360",
        icon: "nav",
        onSelect: () => jumpTo("#analytics-lab"),
      },
      {
        id: "nav-jd-matcher",
        label: "Jump to JD Matcher",
        group: "Navigate",
        keywords: "jd matcher job description recruiter",
        icon: "nav",
        onSelect: () => jumpTo("#jd-matcher"),
      },
      {
        id: "nav-csv-insights",
        label: "Jump to CSV-to-Insights Demo",
        group: "Navigate",
        keywords: "csv upload papaparse insights chart",
        icon: "nav",
        onSelect: () => jumpTo("#csv-insights"),
      },
      {
        id: "nav-education",
        label: "Jump to Education",
        group: "Navigate",
        keywords: "education vit bhopal mtech data science",
        icon: "nav",
        onSelect: () => jumpTo("#education"),
      },
      {
        id: "nav-contact",
        label: "Jump to Contact",
        group: "Navigate",
        keywords: "contact email hire",
        icon: "nav",
        onSelect: () => jumpTo("#contact"),
      },
      {
        id: "page-case-agri360",
        label: "Open Case Study: Agri360",
        group: "Navigate",
        keywords: "case study agri360 data analyst",
        icon: "nav",
        onSelect: () => {
          closePalette();
          window.location.href = "/projects/agri360";
        },
      },
      {
        id: "page-case-bhoomiq",
        label: "Open Case Study: BhoomIQ",
        group: "Navigate",
        keywords: "case study bhoomiq krishi mitra flutter",
        icon: "nav",
        onSelect: () => {
          closePalette();
          window.location.href = "/projects/bhoomiq";
        },
      },
      {
        id: "page-case-decodelabs",
        label: "Open Case Study: DecodeLabs EDA",
        group: "Navigate",
        keywords: "case study decodelabs eda excel",
        icon: "nav",
        onSelect: () => {
          closePalette();
          window.location.href = "/projects/decodelabs-eda";
        },
      },
      {
        id: "page-notes",
        label: "Open Notes (SQL Window Functions)",
        group: "Navigate",
        keywords: "notes blog sql window functions",
        icon: "nav",
        onSelect: () => {
          closePalette();
          window.location.href = "/notes";
        },
      },
      {
        id: "action-copy-email",
        label: `Copy Email (${portfolioData.contact.email})`,
        group: "Quick Actions",
        keywords: "copy email mail gmail",
        icon: "copy",
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(portfolioData.contact.email);
            setCopiedNotice(true);
            setTimeout(() => {
              setCopiedNotice(false);
              closePalette();
            }, 900);
          } catch {
            window.location.href = `mailto:${portfolioData.contact.email}`;
            closePalette();
          }
        },
      },
      {
        id: "action-download-resume",
        label: "Download Resume (PDF)",
        group: "Quick Actions",
        keywords: "resume cv pdf download",
        icon: "download",
        onSelect: () => {
          const link = document.createElement("a");
          link.href = portfolioData.brand.resumeUrl;
          link.download = "Resumemain.pdf";
          link.click();
          closePalette();
        },
      },
      {
        id: "action-open-chat",
        label: 'Ask AI Assistant ("Ask about Siva")',
        group: "Quick Actions",
        keywords: "ai chat chatbot groq ask siva",
        icon: "chat",
        onSelect: () => {
          closePalette();
          window.dispatchEvent(new CustomEvent("open-chat-widget"));
        },
      },
      {
        id: "link-github",
        label: "Open GitHub Profile",
        group: "Links",
        keywords: "github repos code",
        icon: "github",
        onSelect: () => {
          window.open(portfolioData.contact.github, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      {
        id: "link-linkedin",
        label: "Open LinkedIn Profile",
        group: "Links",
        keywords: "linkedin profile connect",
        icon: "linkedin",
        onSelect: () => {
          window.open(portfolioData.contact.linkedin, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
    ],
    [closePalette, jumpTo]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  // Listen for Ctrl+K / Cmd+K shortcut and Navbar custom trigger event
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        closePalette();
      }
    };

    const onCustomOpen = () => {
      setOpen(true);
      setSelectedIndex(0);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [closePalette]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[selectedIndex]?.onSelect();
    }
  };

  const renderIcon = (icon: PaletteAction["icon"]) => {
    switch (icon) {
      case "copy":
        return copiedNotice ? (
          <Check className="h-4 w-4 text-emerald-400" />
        ) : (
          <Copy className="h-4 w-4 text-sky-400" />
        );
      case "download":
        return <Download className="h-4 w-4 text-sky-400" />;
      case "github":
        return <GitHubIcon className="h-4 w-4 text-slate-300" />;
      case "linkedin":
        return <LinkedInIcon className="h-4 w-4 text-slate-300" />;
      case "chat":
        return <MessageSquareText className="h-4 w-4 text-indigo-400" />;
      default:
        return <ArrowRight className="h-4 w-4 text-slate-400" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closePalette}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1120] shadow-2xl shadow-black/70"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
              <Search className="h-4 w-4 text-sky-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or search (e.g., Projects, Email, Resume, GitHub)..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-xs text-slate-400">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((action, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={action.onSelect}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                        isSelected
                          ? "bg-sky-500/15 text-white ring-1 ring-sky-400/30"
                          : "text-slate-300 hover:bg-slate-900"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {renderIcon(action.icon)}
                        <span>
                          {action.id === "action-copy-email" && copiedNotice
                            ? "Copied email to clipboard!"
                            : action.label}
                        </span>
                      </span>

                      <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {action.group === "Links" && (
                          <ExternalLink className="h-3 w-3" />
                        )}
                        {action.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/70 px-4 py-2.5 text-[11px] text-slate-400">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]">
                    ↑↓
                  </kbd>
                  navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]">
                    <CornerDownLeft className="inline h-2.5 w-2.5" />
                  </kbd>
                  select
                </span>
              </div>
              <span>
                <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]">
                  Esc
                </kbd>{" "}
                close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
