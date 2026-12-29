
import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Database,
  Layers3,
  Monitor,
  Terminal,
  ChartNoAxesCombined,
  Sparkles,
} from "lucide-react";

import {
  skillCategories,
  totalSkills,
  type SkillIcon,
} from "@/data/skills";

import {
  Reveal,
  StaggerChildren,
  StaggerItem,
} from "@/components/reveal";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Explore the programming languages, frameworks, backend technologies, databases, cloud services, and development tools used by Harsh Dhobi, a software engineer focused on full-stack development and data science.",
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: "Technical Skills | Harsh Dhobi",
    description:
      "Explore Harsh Dhobi's technical toolkit across programming, frontend and backend development, authentication, databases, cloud storage, and machine learning.",
    url: "/skills",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Technical Skills | Harsh Dhobi",
    description:
      "Discover the technologies, frameworks, programming languages, and tools used by Harsh Dhobi.",
  },
};

const categoryIcons = {
  code: Code2,
  monitor: Monitor,
  terminal: Terminal,
  database: Database,
  layers: Layers3,
  chart: ChartNoAxesCombined,
} satisfies Record<SkillIcon, ComponentType<{ size?: number }>>;

export default function SkillsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090d] text-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-violet-600/[0.12] blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-56 left-[-120px] h-[420px] w-[420px] rounded-full bg-indigo-500/[0.08] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 sm:px-10 sm:pb-32 sm:pt-32 lg:px-16">
          <Reveal>
            <Link
              href="/"
              className="mb-16 inline-flex items-center gap-2 text-sm text-white/40 transition-colors duration-300 hover:text-violet-300"
            >
              <ArrowLeft size={15} />
              Back to home
            </Link>
          </Reveal>

          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <Reveal delay={0.08}>
                <div className="mb-8 flex items-center gap-3">
                  <span className="h-px w-9 bg-violet-400" />
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">
                    Technical capabilities
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[88px]">
                  A toolkit for
                  <br />
                  <span className="text-white/30">building ideas</span>
                  <br />
                  into reality.
                </h1>
              </Reveal>

              <Reveal delay={0.25}>
                <p className="mt-9 max-w-xl text-base leading-8 text-white/45 sm:text-lg">
                  The technologies, languages and tools behind the
                  applications I design, develop and bring to life —
                  from full-stack web applications to data-driven solutions.
                </p>
              </Reveal>
            </div>

            <Reveal direction="left" delay={0.2}>
              <div className="relative border-l border-white/10 pl-7 lg:ml-auto lg:max-w-sm">
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/35">
                  Technical overview
                </span>

                <div className="mt-6 flex items-end gap-4">
                  <span className="text-7xl font-semibold tracking-[-0.08em] text-white sm:text-8xl">
                    {String(totalSkills).padStart(2, "0")}
                  </span>
                  <span className="pb-3 text-sm leading-6 text-white/40">
                    Technologies
                    <br />
                    & tools
                  </span>
                </div>

                <div className="mt-7 h-px w-full bg-white/10" />

                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className="text-white/40">Skill categories</span>
                  <span className="font-medium tabular-nums text-violet-300">
                    {String(skillCategories.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-white/40">Focus</span>
                  <span className="text-right text-white/70">
                    Full-stack & data science
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.35}>
            <div className="mt-20 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/30">
                Scroll to explore
              </span>
              <span className="h-px w-12 bg-violet-400/50" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/25">
                Languages / Frameworks / Infrastructure / Tools
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Technical stack */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-28 lg:px-16 lg:py-36">
        <div className="mb-16 grid gap-8 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-violet-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
                  01 / Technical stack
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                The building blocks
                <span className="text-white/30"> of my work.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal direction="left" delay={0.12}>
            <p className="max-w-md text-sm leading-8 text-white/40 md:ml-auto">
              From programming languages and modern web frameworks to
              cloud services, databases, and machine learning libraries,
              these are the technologies I use to develop practical
              software solutions.
            </p>
          </Reveal>
        </div>

        <div className="space-y-5">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.icon];

            return (
              <Reveal key={category.id} delay={index * 0.04}>
                <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] transition-all duration-500 hover:border-violet-400/30">
                  <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-violet-500/[0.035] blur-[100px] transition-all duration-700 group-hover:bg-violet-500/[0.10]" />

                  <div className="relative grid gap-9 p-7 sm:p-9 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:p-11">
                    {/* Category information */}
                    <div className="relative">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/[0.07] text-violet-300 transition-all duration-500 group-hover:border-violet-400/40 group-hover:bg-violet-400/[0.13]">
                          <Icon size={21} />
                        </div>

                        <span className="font-mono text-xs tracking-[0.2em] text-white/30">
                          {String(index + 1).padStart(2, "0")}
                          <span className="text-violet-400/60"> / </span>
                          {String(skillCategories.length).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-7 text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
                        {category.title}
                      </h3>

                      <p className="mt-4 max-w-sm text-sm leading-7 text-white/40">
                        {category.description}
                      </p>

                      <div className="mt-7 flex items-center gap-3">
                        <span className="h-px w-7 bg-violet-400/60" />
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-violet-300/70">
                          {category.skills.length}{" "}
                          {category.skills.length === 1 ? "skill" : "skills"}
                        </span>
                      </div>
                    </div>

                    {/* Skills list */}
                    <div className="flex items-center border-t border-white/[0.07] pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                      <StaggerChildren
                        className="flex flex-wrap content-center gap-3"
                        stagger={0.055}
                      >
                        {category.skills.map((skill) => (
                          <StaggerItem key={skill}>
                            <div className="inline-flex items-center gap-3 rounded-lg border border-white/[0.09] bg-white/[0.025] px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/[0.08]">
                              <span className="h-1.5 w-1.5 rounded-full bg-violet-400/70 transition-colors duration-300" />
                              <span className="text-sm font-medium text-white/65 transition-colors duration-300 hover:text-white">
                                {skill}
                              </span>
                            </div>
                          </StaggerItem>
                        ))}
                      </StaggerChildren>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Closing section */}
      <section className="relative overflow-hidden border-t border-white/[0.08] bg-[#0d0d13]">
        <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-violet-600/[0.09] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <Reveal>
                <div className="mb-7 flex items-center gap-3 text-violet-300">
                  <Sparkles size={17} />
                  <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                    Beyond the toolkit
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                  Technology is the tool.
                  <br />
                  <span className="text-white/30">
                    Problem-solving is the purpose.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-7 max-w-xl text-sm leading-8 text-white/45 sm:text-base">
                  The best way to understand my technical capabilities is
                  to see how I apply them to real projects and practical
                  development challenges.
                </p>
              </Reveal>
            </div>

            <Reveal direction="left" delay={0.2}>
              <Link
                href="/projects"
                className="group inline-flex w-fit items-center gap-4 border-b border-violet-400/40 pb-3 text-sm font-medium text-white transition-colors duration-300 hover:border-violet-300"
              >
                Explore my projects
                <ArrowUpRight
                  size={18}
                  className="text-violet-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/25">
                Learn. Build. Improve.
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/25">
                Harsh Dhobi — Technical Skills
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
