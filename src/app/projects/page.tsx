import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers3,
} from "lucide-react";

import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore software development projects by Harsh Dhobi, including HotelLux, CallBridge, EcoSage, and an Enterprise Predictive Analytics System. Discover full-stack applications, web development, and data-driven solutions.",

  alternates: {
    canonical: "/projects",
  },

  openGraph: {
    title: "Projects by Harsh Dhobi | Software Engineer",
    description:
      "Explore selected software development projects by Harsh Dhobi, featuring full-stack web applications, database-driven systems, and predictive analytics.",
    url: "/projects",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Projects by Harsh Dhobi | Software Engineer",
    description:
      "Discover software projects built by Harsh Dhobi, including full-stack applications and predictive analytics systems.",
  },
};

export default function ProjectsPage() {
  const projectCount = projects.length;

  const categoryCount = new Set(
    projects.map((project) => project.category)
  ).size;

  return (
    <main className="min-h-screen">
      {/* Projects Hero */}
      <section className="section-spacing">
        <div className="portfolio-container">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="eyebrow mb-7 flex items-center gap-2">
                <Layers3 size={15} />
                Portfolio / Selected Work
              </div>

              <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
                Building ideas
                <br />
                into{" "}
                <span className="accent-gradient-text">
                  reality.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg">
                A selection of software projects focused on
                solving practical problems through thoughtful
                engineering, modern technologies, and meaningful
                digital experiences.
              </p>
            </div>

            {/* Project Statistics */}
            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-6 lg:min-w-[230px] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="text-3xl font-semibold tracking-tight text-white">
                  {String(projectCount).padStart(2, "0")}
                </p>

                <p className="mt-2 text-xs uppercase tracking-widest text-zinc-500">
                  Projects
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold tracking-tight text-white">
                  {String(categoryCount).padStart(2, "0")}
                </p>

                <p className="mt-2 text-xs uppercase tracking-widest text-zinc-500">
                  Areas explored
                </p>
              </div>
            </div>
          </div>

          {/* Section Header */}
          <div className="mt-20 flex items-center justify-between border-y border-white/10 py-5">
            <div>
              <p className="text-sm font-medium text-white">
                Selected Projects
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                A closer look at my development work
              </p>
            </div>

            <span className="text-xs tabular-nums text-zinc-500">
              2026 / Portfolio
            </span>
          </div>

          {/* Project Showcase */}
          <div className="grid gap-x-7 gap-y-14 pt-10 md:grid-cols-2">
            {projects.map((project, index) => {
              const preview = project.screenshots?.[0];

              return (
                <article
                  key={project.slug}
                  className="group min-w-0"
                >
                  {/* Project Screenshot */}
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.title} project`}
                    className="relative block overflow-hidden rounded-2xl border border-white/10 bg-[#111113] transition-all duration-300 hover:border-violet-400/40"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#111113]">
                      {preview ? (
                        <Image
                          src={preview.src}
                          alt={
                            preview.alt ||
                            `${project.title} project screenshot`
                          }
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-contain p-1 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Layers3
                            size={42}
                            className="text-violet-400/50"
                            strokeWidth={1.3}
                          />
                        </div>
                      )}

                      {/* Project Number */}
                      <div className="absolute left-5 top-5">
                        <span className="rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur-md">
                          Project {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Project Year */}
                      <div className="absolute bottom-5 left-5">
                        <span className="text-xs font-medium text-white drop-shadow-md">
                          {project.year}
                        </span>
                      </div>

                      {/* View Project */}
                      <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-all duration-300 group-hover:border-violet-300 group-hover:bg-violet-500">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </Link>

                  {/* Project Information */}
                  <div className="px-1 pt-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs uppercase tracking-[0.16em] text-violet-300">
                        {project.category}
                      </p>

                      <span className="text-xs text-zinc-600">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(projectCount).padStart(2, "0")}
                      </span>
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/title inline-block"
                    >
                      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover/title:text-violet-300 md:text-3xl">
                        {project.title}
                        <span className="text-violet-400">.</span>
                      </h2>
                    </Link>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11px] text-zinc-400 transition-colors hover:border-violet-400/40 hover:text-white"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* Project Actions */}
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/10 pt-5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-violet-300"
                      >
                        Explore project
                        <ArrowUpRight size={16} />
                      </Link>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
                        >
                          <Code2 size={15} />
                          Source code
                          <ArrowUpRight size={13} />
                        </a>
                      )}

                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
                        >
                          Live demo
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Closing Statement */}
          <div className="mt-24 border-t border-white/10 py-16 md:py-20">
            <p className="eyebrow">Beyond the showcase</p>

            <div className="mt-6 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <h2 className="max-w-2xl text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">
                Every project is an opportunity to{" "}
                <span className="text-zinc-500">
                  learn, build, and improve.
                </span>
              </h2>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-violet-300 transition-colors hover:text-white"
              >
                Let&apos;s connect
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="portfolio-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>

          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <Code2 size={15} />
            GitHub
            <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </main>
  );
}