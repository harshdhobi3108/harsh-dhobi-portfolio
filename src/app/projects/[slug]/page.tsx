import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Layers3,
  Monitor,
  ShieldCheck,
  Workflow,
  Wrench,
} from "lucide-react";

import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import ProjectGallery from "@/components/project-gallery";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const pageTitle = `${project.title} | ${siteConfig.name}`;
  const pageDescription = project.description;
  const pageUrl = `/projects/${project.slug}`;

  return {
    title: pageTitle,
    description: pageDescription,

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      type: "article",
      siteName: siteConfig.name,
    },

    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
  };
}

export default function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen">
          <div className="portfolio-container py-32">
            <div className="h-10 w-2/3 animate-pulse rounded-lg bg-white/[0.05]" />
            <div className="mt-8 h-5 w-1/2 animate-pulse rounded bg-white/[0.05]" />
            <div className="mt-16 h-48 animate-pulse rounded-2xl bg-white/[0.05]" />
          </div>
        </main>
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

async function ProjectDetailContent({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  const isHotelLux = project.slug === "hotellux";
  const caseStudy = project.caseStudy;

  return (
    <main className="min-h-screen">
      {/* Project Introduction */}
      <section className="section-spacing">
        <div className="portfolio-container">
          <div className="max-w-4xl">
            <Link
              href="/projects"
              className="mb-9 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
            >
              <ArrowDown size={14} className="rotate-90" />
              Back to projects
            </Link>

            <div className="eyebrow mb-7 flex items-center gap-2">
              <Layers3 size={15} />
              Project / {project.category}
            </div>

            <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
              {project.title}
              <span className="text-violet-400">.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400 md:text-xl">
              {project.description}
            </p>

            {/* Project Information */}
            <div className="mt-12 grid grid-cols-2 gap-8 border-y border-white/10 py-8 md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-500">
                  Category
                </p>
                <p className="mt-3 text-sm font-medium text-white">
                  {project.category}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-500">
                  Year
                </p>
                <p className="mt-3 text-sm font-medium text-white">
                  {project.year}
                </p>
              </div>

              <div className="col-span-2 md:col-span-1">
                <p className="text-xs uppercase tracking-widest text-zinc-500">
                  Project Type
                </p>
                <p className="mt-3 text-sm font-medium text-white">
                  {isHotelLux ? "Full-Stack Development" : "Portfolio Project"}
                </p>
              </div>
            </div>

            {/* Project Links */}
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
              >
                <Code2 size={17} />
                View Source Code
                <ArrowUpRight size={15} />
              </a>

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-violet-400/50 hover:bg-white/[0.05]"
                >
                  <Monitor size={17} />
                  Live Demo
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>

            {isHotelLux && (
              <div className="mt-14 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-zinc-500">
                <span className="h-px w-10 bg-violet-400/60" />
                Explore the case study
                <ArrowDown size={14} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Project Screenshot Gallery */}
      <ProjectGallery
        screenshots={project.screenshots}
        projectTitle={project.title}
      />

      {/* HOTEL LUX CASE STUDY */}
      {isHotelLux && caseStudy ? (
        <>
          {/* Case Study Overview */}
          <section
            id="case-study"
            className="border-t border-white/10 py-20 md:py-28"
          >
            <div className="portfolio-container">
              <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
                <div>
                  <p className="eyebrow">01 / Project Overview</p>
                  <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                    Building a connected hotel management experience.
                  </h2>
                </div>

                <div>
                  <p className="text-base leading-8 text-zinc-400 md:text-lg">
                    {project.overview}
                  </p>

                  <div className="mt-10 grid gap-6 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-6">
                      <p className="text-xs uppercase tracking-widest text-zinc-500">
                        My Role
                      </p>
                      <p className="mt-3 text-lg font-medium text-white">
                        {caseStudy.role}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-6">
                      <p className="text-xs uppercase tracking-widest text-zinc-500">
                        Application Type
                      </p>
                      <p className="mt-3 text-lg font-medium text-white">
                        Full-Stack Web Application
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Problem and Objective */}
          <section className="border-t border-white/10 py-20 md:py-28">
            <div className="portfolio-container">
              <div className="mb-14 max-w-2xl">
                <p className="eyebrow">02 / The Challenge</p>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Understanding the problem before building the solution.
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-8 md:p-10">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
                    <Workflow size={20} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-white">
                    The Problem
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-400 md:text-base">
                    {caseStudy.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-8 md:p-10">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
                    <CheckCircle2 size={20} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-white">
                    The Objective
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-400 md:text-base">
                    {caseStudy.objective}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Solution */}
          <section className="border-t border-white/10 py-20 md:py-28">
            <div className="portfolio-container grid gap-12 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="eyebrow">03 / The Solution</p>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">
                  How I approached it.
                </h2>
              </div>

              <div>
                <p className="text-base leading-8 text-zinc-400 md:text-lg">
                  {caseStudy.solution}
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  <span className="rounded-lg border border-violet-400/20 bg-violet-400/[0.06] px-4 py-3 text-sm text-violet-200">
                    Customer Experience
                  </span>
                  <span className="rounded-lg border border-violet-400/20 bg-violet-400/[0.06] px-4 py-3 text-sm text-violet-200">
                    Administrative Workflows
                  </span>
                  <span className="rounded-lg border border-violet-400/20 bg-violet-400/[0.06] px-4 py-3 text-sm text-violet-200">
                    Centralized Database
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Key Features */}
          <section className="border-t border-white/10 py-20 md:py-28">
            <div className="portfolio-container">
              <div className="mb-14 max-w-2xl">
                <p className="eyebrow">04 / Core Features</p>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  More than a booking application.
                </h2>
                <p className="mt-5 text-base leading-8 text-zinc-400">
                  HotelLux brings customer reservations and internal hotel
                  operations into one application.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {caseStudy.features.map((feature, index) => (
                  <article
                    key={feature.title}
                    className="group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-violet-400/30 md:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium tracking-widest text-violet-300">
                        0{index + 1}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-zinc-600 transition-colors group-hover:text-violet-300"
                      />
                    </div>

                    <h3 className="mt-8 text-xl font-semibold text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-zinc-400">
                      {feature.description}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {feature.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-6 text-zinc-300"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-1 shrink-0 text-violet-300"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Technical Highlights */}
          <section className="border-t border-white/10 py-20 md:py-28">
            <div className="portfolio-container">
              <div className="mb-14 grid gap-8 md:grid-cols-[1fr_2fr]">
                <div>
                  <p className="eyebrow">05 / Engineering</p>
                  <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">
                    Technical implementation.
                  </h2>
                </div>

                <p className="max-w-2xl text-base leading-8 text-zinc-400">
                  Beyond the interface, the application includes backend
                  logic for reservation handling, database operations, and
                  access control.
                </p>
              </div>

              <div className="space-y-4">
                {caseStudy.technicalHighlights.map((item, index) => (
                  <article
                    key={item.title}
                    className="grid gap-6 rounded-xl border border-white/10 bg-white/[0.02] p-7 md:grid-cols-[72px_1fr_1.2fr] md:items-start md:p-8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/[0.07] text-violet-300">
                      {index === 0 ? (
                        <Database size={20} />
                      ) : index === 1 ? (
                        <ShieldCheck size={20} />
                      ) : (
                        <Layers3 size={20} />
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-zinc-400">
                        {item.description}
                      </p>
                    </div>

                    <ul className="space-y-3">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-6 text-zinc-300"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-1 shrink-0 text-violet-300"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Challenges */}
          <section className="border-t border-white/10 py-20 md:py-28">
            <div className="portfolio-container">
              <div className="mb-14 max-w-2xl">
                <p className="eyebrow">06 / Problem Solving</p>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Engineering decisions that matter.
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {caseStudy.challenges.map((challenge) => (
                  <article
                    key={challenge.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-9"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
                      <Wrench size={19} />
                    </div>

                    <h3 className="mt-7 text-xl font-semibold text-white">
                      {challenge.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-zinc-400">
                      {challenge.description}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {challenge.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-6 text-zinc-300"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-1 shrink-0 text-violet-300"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Generic Project Overview */}
          <section className="border-t border-white/10 py-20 md:py-28">
            <div className="portfolio-container grid gap-12 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="eyebrow">01 / Overview</p>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">
                  About the project
                </h2>
              </div>

              <div>
                <p className="text-base leading-8 text-zinc-400 md:text-lg">
                  {project.overview}
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Technologies */}
      <section className="border-t border-white/10 py-20 md:py-28">
        <div className="portfolio-container grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">
              {isHotelLux ? "07" : "02"} / Technology
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">
              Built with
            </h2>
          </div>

          <div>
            <p className="mb-7 max-w-xl text-base leading-7 text-zinc-400">
              Technologies and tools used in this project.
            </p>

            <div className="flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-violet-400/40 hover:text-white"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* More Projects */}
      <section className="border-t border-white/10 py-20 md:py-28">
        <div className="portfolio-container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Explore More</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Other projects
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              View all projects
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group rounded-xl border border-white/10 bg-white/[0.02] p-7 transition-all hover:border-violet-400/40 hover:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    {item.category}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-zinc-500 transition-colors group-hover:text-violet-300"
                  />
                </div>

                <h3 className="mt-8 text-xl font-semibold text-white transition-colors group-hover:text-violet-300">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="portfolio-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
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

            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}