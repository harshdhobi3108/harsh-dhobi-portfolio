
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers3,
  Sparkles,
} from "lucide-react";

import { projects } from "@/data/projects";

import {
  Reveal,
  StaggerChildren,
  StaggerItem,
} from "@/components/reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore software development projects by Harsh Dhobi, including HotelLux, CallBridge, EcoSage, and InsightCore. Discover full-stack applications, database-driven systems, and predictive analytics.",

  alternates: {
    canonical: "/projects",
  },

  openGraph: {
    title: "Projects by Harsh Dhobi | Software Engineer",
    description:
      "Explore selected software development projects by Harsh Dhobi, featuring full-stack applications, database-driven systems, and predictive analytics.",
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

  const featuredCount = projects.filter(
    (project) => project.featured
  ).length;

  const categoryCount = new Set(
    projects.map((project) => project.category)
  ).size;

  const featuredProject = projects[0];
  const remainingProjects = projects.slice(1);

  return (
    <main className="min-h-screen overflow-hidden bg-[#09090d] text-white">

      {/* ================================================== */}
      {/* HERO */}
      {/* ================================================== */}

      <section className="relative border-b border-white/[0.07]">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 h-[550px] w-[550px] rounded-full bg-violet-600/[0.10] blur-[160px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-0 h-[350px] w-[350px] rounded-full bg-purple-600/[0.06] blur-[130px]"
        />

        <div className="portfolio-container relative pb-20 pt-24 md:pb-28 md:pt-36">

          <Reveal>
            <div className="mb-12 flex items-center gap-3">
              <span className="h-px w-9 bg-violet-400" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-violet-300">
                Portfolio / Selected Work
              </span>
            </div>
          </Reveal>

          <div className="grid gap-14 lg:grid-cols-[1fr_260px] lg:items-end">

            {/* Hero heading */}

            <div>
              <Reveal delay={0.08}>
                <h1 className="max-w-5xl text-[clamp(3.7rem,9vw,8rem)] font-semibold leading-[0.91] tracking-[-0.085em]">
                  Selected
                  <br />
                  <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-purple-500 bg-clip-text text-transparent">
                    projects.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="mt-10 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg">
                  A collection of things I&apos;ve designed, developed,
                  and brought to life. Each project represents a
                  different problem, a different challenge, and
                  another opportunity to build something meaningful.
                </p>
              </Reveal>
            </div>

            {/* Project statistics */}

            <Reveal direction="right" delay={0.2}>
              <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/[0.10] pt-7 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">

                <div>
                  <p className="text-4xl font-semibold tracking-[-0.06em] text-white md:text-5xl">
                    {String(projectCount).padStart(2, "0")}
                    <span className="text-violet-400">.</span>
                  </p>

                  <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Projects built
                  </p>
                </div>

                <div>
                  <p className="text-4xl font-semibold tracking-[-0.06em] text-white md:text-5xl">
                    {String(featuredCount).padStart(2, "0")}
                    <span className="text-violet-400">.</span>
                  </p>

                  <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Featured work
                  </p>
                </div>

                <div className="col-span-2 border-t border-white/[0.08] pt-5 lg:col-span-1">
                  <p className="text-sm text-zinc-300">
                    Across {categoryCount} different areas of development.
                  </p>
                </div>

              </div>
            </Reveal>

          </div>

          <Reveal delay={0.3}>
            <div className="mt-24 flex items-center justify-between border-t border-white/[0.07] pt-6">
              <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-600">
                Scroll to explore
              </span>

              <ArrowDown
                size={15}
                className="animate-bounce text-violet-400"
              />
            </div>
          </Reveal>

        </div>
      </section>


      {/* ================================================== */}
      {/* FEATURED PROJECT */}
      {/* ================================================== */}

      {featuredProject && (
        <section className="border-b border-white/[0.07] py-24 md:py-32">

          <div className="portfolio-container">

            <Reveal>
              <div className="mb-10 flex items-center justify-between gap-5">

                <div>
                  <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300">
                    <Sparkles size={14} />
                    Featured project
                  </p>

                  <p className="mt-3 text-xs text-zinc-600">
                    A closer look at the latest selected work
                  </p>
                </div>

                <span className="font-mono text-xs text-zinc-600">
                  01 / {String(projectCount).padStart(2, "0")}
                </span>

              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <article className="group relative overflow-hidden border border-white/[0.10] bg-[#101014] transition-colors duration-500 hover:border-violet-400/40">

                <div className="grid lg:grid-cols-[1.35fr_0.65fr]">

                  {/* Screenshot */}

                  <Link
                    href={`/projects/${featuredProject.slug}`}
                    aria-label={`View ${featuredProject.title} case study`}
                    className="relative block min-w-0 overflow-hidden bg-[#0d0d11]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[1.35/1]">

                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.12),transparent_65%)]"
                      />

                      {featuredProject.screenshots?.[0] ? (
                        <Image
                          src={featuredProject.screenshots[0].src}
                          alt={
                            featuredProject.screenshots[0].alt ||
                            `${featuredProject.title} project preview`
                          }
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 65vw"
                          className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.035] sm:p-5"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Layers3
                            size={50}
                            strokeWidth={1}
                            className="text-violet-400/50"
                          />
                        </div>
                      )}

                      <div className="absolute left-5 top-5">
                        <span className="border border-white/15 bg-black/60 px-3 py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md">
                          Featured / {featuredProject.year}
                        </span>
                      </div>

                      <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-300 group-hover:border-violet-300 group-hover:bg-violet-500">
                        <ArrowUpRight size={19} />
                      </div>

                    </div>
                  </Link>

                  {/* Information */}

                  <div className="flex flex-col justify-between p-7 md:p-9 lg:p-10">

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-300">
                        {featuredProject.category}
                      </p>

                      <h2 className="mt-7 text-3xl font-semibold tracking-[-0.06em] text-white md:text-4xl lg:text-5xl">
                        {featuredProject.title}
                        <span className="text-violet-400">.</span>
                      </h2>

                      <p className="mt-6 text-sm leading-8 text-zinc-400">
                        {featuredProject.description}
                      </p>

                      <div className="mt-8 flex flex-wrap gap-2">
                        {featuredProject.technologies.slice(0, 5).map((technology) => (
                          <span
                            key={technology}
                            className="border border-white/[0.09] bg-white/[0.025] px-3 py-2 text-[10px] text-zinc-400 transition-colors hover:border-violet-400/40 hover:text-white"
                          >
                            {technology}
                          </span>
                        ))}

                        {featuredProject.technologies.length > 5 && (
                          <span className="border border-white/[0.09] px-3 py-2 text-[10px] text-zinc-500">
                            +{featuredProject.technologies.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-10 border-t border-white/[0.09] pt-6">

                      <Link
                        href={`/projects/${featuredProject.slug}`}
                        className="group/link inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-violet-300"
                      >
                        Explore case study

                        <ArrowUpRight
                          size={17}
                          className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                        />
                      </Link>

                      {featuredProject.liveDemo && (
                        <a
                          href={featuredProject.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-6 inline-flex items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-white"
                        >
                          Live demo
                          <ExternalLink size={12} />
                        </a>
                      )}

                    </div>

                  </div>
                </div>
              </article>
            </Reveal>

          </div>
        </section>
      )}


      {/* ================================================== */}
      {/* MORE PROJECTS */}
      {/* ================================================== */}

      {remainingProjects.length > 0 && (
        <section className="py-24 md:py-32">

          <div className="portfolio-container">

            <Reveal>
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300">
                    The collection
                  </p>

                  <h2 className="mt-6 text-4xl font-semibold tracking-[-0.07em] md:text-6xl">
                    More things
                    <br />
                    <span className="text-zinc-500">I&apos;ve built.</span>
                  </h2>
                </div>

                <p className="max-w-sm text-sm leading-7 text-zinc-500">
                  Different ideas, technologies, and engineering
                  challenges. Explore the work behind each project.
                </p>

              </div>
            </Reveal>

            <StaggerChildren
              className="grid gap-x-8 gap-y-16 md:grid-cols-2"
              stagger={0.14}
            >

              {remainingProjects.map((project, index) => {
                const preview = project.screenshots?.[0];

                const projectNumber = String(index + 2).padStart(2, "0");

                return (
                  <StaggerItem key={project.slug}>

                    <article className="group min-w-0">

                      {/* Image */}

                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`View ${project.title} project`}
                        className="relative block overflow-hidden border border-white/[0.10] bg-[#101014] transition-colors duration-500 hover:border-violet-400/50"
                      >

                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0d11]">

                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.10),transparent_65%)]"
                          />

                          {preview ? (
                            <Image
                              src={preview.src}
                              alt={
                                preview.alt ||
                                `${project.title} project screenshot`
                              }
                              fill
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:p-4"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <Layers3
                                size={42}
                                strokeWidth={1}
                                className="text-violet-400/50"
                              />
                            </div>
                          )}

                          {/* Number */}

                          <div className="absolute left-5 top-5">
                            <span className="border border-white/15 bg-black/60 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                              Project / {projectNumber}
                            </span>
                          </div>

                          {/* Year */}

                          <div className="absolute bottom-5 left-5">
                            <span className="text-xs font-medium text-white drop-shadow-md">
                              {project.year}
                            </span>
                          </div>

                          {/* Arrow */}

                          <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-300 group-hover:border-violet-300 group-hover:bg-violet-500">
                            <ArrowUpRight size={17} />
                          </div>

                        </div>
                      </Link>


                      {/* Project information */}

                      <div className="pt-7">

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-violet-300">
                            {project.category}
                          </p>

                          <span className="font-mono text-[10px] text-zinc-600">
                            {projectNumber} / {String(projectCount).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="mt-4 flex items-start justify-between gap-5">

                          <Link
                            href={`/projects/${project.slug}`}
                            className="group/title"
                          >
                            <h3 className="text-2xl font-semibold tracking-[-0.05em] text-white transition-colors duration-300 group-hover/title:text-violet-300 md:text-3xl">
                              {project.title}
                              <span className="text-violet-400">.</span>
                            </h3>
                          </Link>

                          <span className="pt-2 text-xs text-zinc-600">
                            {project.year}
                          </span>

                        </div>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">
                          {project.description}
                        </p>

                        {/* Technologies */}

                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.technologies.slice(0, 5).map((technology) => (
                            <span
                              key={technology}
                              className="border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[10px] text-zinc-400 transition-colors duration-300 hover:border-violet-400/40 hover:text-white"
                            >
                              {technology}
                            </span>
                          ))}

                          {project.technologies.length > 5 && (
                            <span className="border border-white/[0.08] px-3 py-1.5 text-[10px] text-zinc-600">
                              +{project.technologies.length - 5}
                            </span>
                          )}
                        </div>

                        {/* Links */}

                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/[0.09] pt-5">

                          <Link
                            href={`/projects/${project.slug}`}
                            className="group/explore inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-violet-300"
                          >
                            View case study

                            <ArrowUpRight
                              size={15}
                              className="transition-transform duration-300 group-hover/explore:-translate-y-1 group-hover/explore:translate-x-1"
                            />
                          </Link>

                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-white"
                            >
                              Source code
                              <ExternalLink size={12} />
                            </a>
                          )}

                          {project.liveDemo && (
                            <a
                              href={project.liveDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-white"
                            >
                              Live demo
                              <ExternalLink size={12} />
                            </a>
                          )}

                        </div>

                      </div>

                    </article>

                  </StaggerItem>
                );
              })}

            </StaggerChildren>

          </div>
        </section>
      )}


      {/* ================================================== */}
      {/* CLOSING SECTION */}
      {/* ================================================== */}

      <section className="relative overflow-hidden border-t border-white/[0.07] bg-white/[0.015] py-20 md:py-28">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[350px] w-[350px] rounded-full bg-violet-600/[0.07] blur-[130px]"
        />

        <div className="portfolio-container relative">

          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">

              <div>
                <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300">
                  <Code2 size={14} />
                  Always building
                </p>

                <h2 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.07em] md:text-6xl">
                  The next idea
                  <br />
                  is always
                  <span className="text-zinc-500"> worth exploring.</span>
                </h2>

                <p className="mt-7 max-w-xl text-sm leading-8 text-zinc-500">
                  Every project is another step in learning,
                  experimenting, and creating better software.
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex w-fit items-center gap-4 border-b border-violet-400/40 pb-3 text-sm font-semibold text-white transition-colors hover:border-violet-300 hover:text-violet-300"
              >
                Have a project in mind?

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

            </div>
          </Reveal>

        </div>
      </section>

    </main>
  );
}
