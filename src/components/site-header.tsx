
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { siteConfig } from "@/data/site";

function LinkedInIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      setMenuOpen(false);
    }
  }, [pathname]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;

    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#09090d]/85 backdrop-blur-2xl">
      <div className="portfolio-container">
        <div className="flex h-[76px] items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-label="Harsh Dhobi - Home"
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/[0.08] text-base font-bold tracking-tight text-white transition-all duration-300 group-hover:border-violet-400/50 group-hover:bg-violet-400/[0.14]">
              HD<span className="text-violet-400">.</span>
            </span>

            <span className="hidden flex-col sm:flex">
              <span className="text-sm font-semibold tracking-tight text-white">
                Harsh Dhobi
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.19em] text-zinc-500">
                Software Developer
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    active
                      ? "text-white"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute bottom-0 left-3.5 right-3.5 h-px origin-center bg-violet-400 transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Harsh Dhobi on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-zinc-400 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <LinkedInIcon size={17} />
            </a>

            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-4 py-2.5 text-[13px] font-medium text-white transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight
                size={15}
                className="text-violet-400 transition-transform duration-300"
              />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-all duration-200 hover:border-violet-400/30 hover:bg-violet-400/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:hidden"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out md:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Mobile navigation"
              className="border-t border-white/[0.07] py-5"
            >
              <div className="mb-4 px-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
                  Navigation
                </p>
              </div>

              <div className="flex flex-col gap-1">
                {siteConfig.navigation.map((item, index) => {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                        active
                          ? "bg-violet-400/[0.09] text-white"
                          : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-zinc-600">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </span>

                      {active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-white/[0.07] pt-5">
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-3 flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-violet-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <LinkedInIcon size={16} />
                  Connect on LinkedIn
                  <ArrowUpRight size={15} />
                </a>

                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                >
                  Let&apos;s talk
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
