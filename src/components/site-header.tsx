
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
  const [headerReady, setHeaderReady] = useState(false);

  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  // Header entrance animation.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setHeaderReady(true));

    return () => cancelAnimationFrame(frame);
  }, []);

  // Close mobile menu whenever the route changes.
  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      setMenuOpen(false);
    }
  }, [pathname]);

  // Close mobile menu with Escape.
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

  // Prevent background scrolling while mobile menu is open.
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
    <header
      className={`sticky top-0 z-50 border-b border-white/[0.06] bg-[#09090d]/80 backdrop-blur-2xl transition-all duration-700 motion-reduce:transition-none ${
        headerReady
          ? "translate-y-0 opacity-100"
          : "-translate-y-3 opacity-0"
      }`}
    >
      {/* Ambient violet light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent"
      />

      <div className="portfolio-container">
        <div className="flex h-[76px] items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-label="Harsh Dhobi - Home"
            className="group relative flex items-center gap-3.5"
          >
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-400/[0.16] to-violet-400/[0.035] text-[15px] font-bold tracking-[-0.08em] text-white shadow-[0_0_25px_rgba(139,92,246,0.07)] transition-all duration-500 group-hover:border-violet-400/50 group-hover:shadow-[0_0_28px_rgba(139,92,246,0.25)] animate-[brandGlow_4s_ease-in-out_infinite] motion-reduce:animate-none">
              <span className="relative z-10">
                HD<span className="text-violet-400">.</span>
              </span>

              <span className="absolute inset-0 translate-y-full bg-violet-400/10 transition-transform duration-500 group-hover:translate-y-0" />
            </span>

            <span className="hidden flex-col sm:flex">
              <span className="text-[13px] font-semibold tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-violet-200">
                Harsh Dhobi
              </span>

              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                Software Developer
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {siteConfig.navigation.map((item, index) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative rounded-lg px-3.5 py-2.5 text-[12px] font-medium tracking-[0.01em] transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transform-none ${
                    active
                      ? "text-white"
                      : "text-zinc-500 hover:text-zinc-100"
                  }`}
                  style={{
                    animation: `navReveal 0.5s ease-out ${index * 80}ms both`,
                  }}
                >
                  <span className="relative z-10">{item.label}</span>

                  {/* Animated underline */}
                  <span
                    className={`absolute inset-x-2 bottom-0 h-px origin-center bg-gradient-to-r from-transparent via-violet-400 to-transparent transition-transform duration-300 ${
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  {/* Active background */}
                  {active && (
                    <span className="absolute inset-0 rounded-lg bg-violet-400/[0.045]" />
                  )}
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
              className="group inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.025] text-zinc-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/35 hover:bg-violet-400/[0.08] hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <LinkedInIcon size={16} />
            </a>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-lg border border-violet-400/25 bg-violet-400/[0.09] px-4 py-2.5 text-[12px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-400/[0.16] hover:shadow-[0_0_24px_rgba(139,92,246,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              Let&apos;s talk

              <ArrowUpRight
                size={14}
                className="text-violet-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.035] text-zinc-300 transition-all duration-300 hover:border-violet-400/35 hover:bg-violet-400/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:hidden"
          >
            <span className="transition-transform duration-300">
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </span>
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
              className="border-t border-white/[0.07] py-6"
            >
              <div className="mb-5 flex items-center justify-between px-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
                  Explore
                </p>

                <span className="text-[10px] font-mono tracking-wider text-zinc-700">
                  HD / 2026
                </span>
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
                      className={`group flex items-center justify-between rounded-xl px-3.5 py-3.5 text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                        active
                          ? "border border-violet-400/15 bg-violet-400/[0.08] text-white"
                          : "border border-transparent text-zinc-400 hover:border-white/[0.06] hover:bg-white/[0.035] hover:text-white"
                      }`}
                      style={{
                        transitionDelay: menuOpen
                          ? `${index * 55}ms`
                          : "0ms",
                        transform: menuOpen
                          ? "translateY(0)"
                          : "translateY(10px)",
                        opacity: menuOpen ? 1 : 0,
                      }}
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`font-mono text-[10px] transition-colors ${
                            active
                              ? "text-violet-300"
                              : "text-zinc-600 group-hover:text-zinc-400"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="font-medium">{item.label}</span>
                      </span>

                      {active ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.7)]" />
                      ) : (
                        <ArrowUpRight
                          size={14}
                          className="text-zinc-700 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300 group-hover:opacity-100"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Mobile Actions */}
              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-3 flex items-center justify-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-sm font-medium text-zinc-300 transition-all duration-300 hover:border-violet-400/35 hover:bg-violet-400/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <LinkedInIcon size={16} />
                  Connect on LinkedIn
                  <ArrowUpRight size={14} />
                </a>

                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_4px_24px_rgba(139,92,246,0.12)] transition-all duration-300 hover:bg-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                >
                  Let&apos;s talk

                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              <p className="mt-6 text-center text-[10px] tracking-wide text-zinc-600">
                Designed & built with intention.
              </p>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
