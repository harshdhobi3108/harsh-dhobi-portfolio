
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/data/site";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[15px] w-[15px]"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.63 1.21 3.27.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[15px] w-[15px]"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.98V9h2.95v9.45ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74H15.5v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.23V9h2.83v1.29h.04c.39-.74 1.36-1.52 2.8-1.52 2.99 0 3.55 1.97 3.55 4.53v5.15Z" />
    </svg>
  );
}

export default function SiteFooter() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-white/[0.07] bg-[#09090d]">
      <div className="portfolio-container flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        {/* Brand and Copyright */}
        <div>
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-white no-underline transition-colors hover:text-violet-300"
          >
            {siteConfig.name}
            <span className="text-violet-400">.</span>
          </Link>

          <p className="mt-2 text-xs text-zinc-600">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 no-underline transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <GitHubIcon />
            <span>GitHub</span>
            <ArrowUpRight size={13} />
          </a>

          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn profile"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 no-underline transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
