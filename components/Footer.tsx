import { Mail, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

// Minimal footer with brand mark, quick anchor links, and social profiles
export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <div className="flex items-center gap-2 font-mono text-sm font-bold tracking-widest text-white">
            <Sparkles className="h-4 w-4 text-sky-400" />
            <span>{portfolioData.brand.logo}</span>
          </div>
          <p className="text-xs text-slate-400">
            {portfolioData.brand.fullName} • {portfolioData.brand.goal}
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400"
          aria-label="Footer"
        >
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${portfolioData.contact.email}`}
            aria-label="Email"
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
