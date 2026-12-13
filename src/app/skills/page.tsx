
import type { Metadata } from "next";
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
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Explore the programming languages, frameworks, databases, and development tools used by Harsh Dhobi, a Computer Engineering graduate focused on full-stack development and software engineering.",
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: "Technical Skills | Harsh Dhobi",
    description:
      "Explore Harsh Dhobi's technical skills, including programming languages, frontend and backend technologies, databases, and development tools.",
    url: "/skills",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Technical Skills | Harsh Dhobi",
    description:
      "Discover the technologies, programming languages, frameworks, and tools used by Harsh Dhobi.",
  },
};

const categoryIcons = {
  code: Code2,
  monitor: Monitor,
  terminal: Terminal,
  database: Database,
  layers: Layers3,
  chart: ChartNoAxesCombined,
} satisfies Record<SkillIcon, React.ElementType>;

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-[#09090d] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/[0.12] blur-[140px]" />

        <div className="pointer-events-none absolute -bottom-48 left-[-100px] h-[420px] w-[420px] rounded-full bg-indigo-500/[0.08] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 sm:px-10 sm:pb-28 sm:pt-32 lg:px-16">
          <Link
            href="/"
            className="mb-16 inline-flex items-center gap-2 text-sm text-white/45 transition-colors hover:text-white"
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>

          <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-violet-400" />

                <span className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">
                  Technical capabilities
                </span>
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                The tools
                <br />
                <span className="text-white/35">behind the</span>
                <br />
                things I build.
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
                A collection of programming languages, technologies, and
                development tools I use to turn ideas into practical software
                solutions.
              </p>
            </div>

            <div className="relative border-l border-white/10 pl-7 lg:ml-auto lg:w-full lg:max-w-sm">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/35">
                Technical overview
              </span>

              <div className="mt-6 flex items-end gap-4">
                <span className="text-7xl font-semibold tracking-[-0.07em] text-white">
                  {String(totalSkills).padStart(2, "0")}
                </span>

                <span className="pb-2 text-sm text-white/45">
                  Technologies
                  <br />
                  & tools
                </span>
              </div>

              <div className="mt-7 h-px w-full bg-white/10" />

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-white/40">Skill categories</span>
                <span className="font-medium text-violet-300">
                  {String(skillCategories.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Categories */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mb-16">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-violet-400" />

            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
              01 / Technical stack
            </span>
          </div>

          <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
            Technologies I work with.
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-white/40 sm:text-base">
            Organized by area of application, from core programming languages
            to the tools used throughout the development process.
          </p>
        </div>

        <div className="space-y-5">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.icon];

            return (
              <article
                key={category.id}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#101016] p-7 transition-colors duration-300 hover:border-violet-400/30 sm:p-9 lg:p-10"
              >
                <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-500/[0.05] blur-[90px] transition-colors duration-500 group-hover:bg-violet-500/[0.10]" />

                <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                  {/* Category information */}
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/[0.08] text-violet-300">
                        <Icon size={21} />
                      </div>

                      <span className="text-xs font-medium tracking-[0.2em] text-white/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-7 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                      {category.title}
                    </h3>

                    <p className="mt-4 max-w-sm text-sm leading-7 text-white/40">
                      {category.description}
                    </p>

                    <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-violet-300/70">
                      {category.skills.length}{" "}
                      {category.skills.length === 1 ? "skill" : "skills"}
                    </p>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-3 lg:justify-start">
                    {category.skills.map((skill) => (
                      <div
                        key={skill}
                        className="group/skill inline-flex items-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 py-3 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.07]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400/70 transition-colors group-hover/skill:bg-violet-300" />

                        <span className="text-sm font-medium text-white/65 transition-colors group-hover/skill:text-white">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Closing section */}
      <section className="border-t border-white/[0.08] bg-[#0d0d13]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#111018] px-7 py-12 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-500/[0.13] blur-[100px]" />

            <div className="relative max-w-3xl">
              <div className="mb-6 flex items-center gap-3 text-violet-300">
                <Sparkles size={17} />

                <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                  Beyond the toolkit
                </span>
              </div>

              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Skills matter.
                <span className="text-white/35">
                  {" "}
                  What you build with them matters more.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-white/45 sm:text-base">
                Explore the projects where I put these technologies into
                practice and solve real development challenges.
              </p>

              <Link
                href="/projects"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-violet-200"
              >
                Explore my projects
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>

          <Link
            href="/experience"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            View experience
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </footer>
    </main>
  );
}