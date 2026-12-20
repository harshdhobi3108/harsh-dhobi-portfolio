
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Code2,
  Layers3,
  Sparkles,
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  Monitor,
  Lightbulb,
} from "lucide-react";

import { experience } from "@/data/experience";
import {
  Reveal,
  StaggerChildren,
  StaggerItem,
} from "@/components/reveal";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Explore Harsh Dhobi's professional experience, including data science, predictive analytics, machine learning, and full-stack web development internships.",
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: "Professional Experience | Harsh Dhobi",
    description:
      "Explore professional experience, technical responsibilities, projects, and technologies used by Harsh Dhobi.",
    url: "/experience",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Professional Experience | Harsh Dhobi",
    description:
      "Explore Harsh Dhobi's internship experience and practical software development contributions.",
  },
};

const internshipCount = experience.filter((item) =>
  item.type.toLowerCase().includes("internship")
).length;

const sectionIcons = [
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  Monitor,
];

export default function ExperiencePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090d] text-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/[0.12] blur-[140px]" />

        <div className="pointer-events-none absolute -bottom-48 left-[-100px] h-[420px] w-[420px] rounded-full bg-indigo-500/[0.08] blur-[130px]" />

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
                    Professional journey
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[88px]">
                  Experience
                  <br />
                  <span className="text-white/30">built through</span>
                  <br />
                  real work.
                </h1>
              </Reveal>

              <Reveal delay={0.24}>
                <p className="mt-9 max-w-xl text-base leading-8 text-white/45 sm:text-lg">
                  An overview of my professional journey, technical
                  contributions, and the real-world projects I have
                  worked on across data science and web development.
                </p>
              </Reveal>
            </div>

            <Reveal direction="left" delay={0.2}>
              <div className="relative border-l border-white/10 pl-7 lg:ml-auto lg:max-w-sm">
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/35">
                  Experience overview
                </span>

                <div className="mt-6 flex items-end gap-4">
                  <span className="text-7xl font-semibold tracking-[-0.08em] text-white sm:text-8xl">
                    {String(internshipCount).padStart(2, "0")}
                  </span>

                  <span className="pb-3 text-sm leading-6 text-white/40">
                    Internship
                    <br />
                    experiences
                  </span>
                </div>

                <div className="mt-7 h-px w-full bg-white/10" />

                <p className="mt-5 text-sm leading-7 text-white/40">
                  Focused on building practical applications, exploring
                  analytical solutions, and applying technical knowledge
                  to real development challenges.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.32}>
            <div className="mt-20 flex items-center gap-4 border-t border-white/[0.08] pt-6">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/30">
                Scroll to explore
              </span>
              <span className="h-px w-12 bg-violet-400/50" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/25">
                Experience / Contributions / Growth
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-28 lg:px-16 lg:py-36">
        <div className="mb-16 grid gap-8 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-violet-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
                  01 / Experience
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                Where I&apos;ve
                <span className="text-white/30"> made an impact.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal direction="left" delay={0.12}>
            <p className="max-w-md text-sm leading-8 text-white/40 md:ml-auto">
              Professional exposure through internships, collaborative
              development, and hands-on technical contributions.
            </p>
          </Reveal>
        </div>

        <div className="relative space-y-12 sm:space-y-16">
          {/* Timeline line */}
          <div className="pointer-events-none absolute bottom-10 left-[19px] top-10 hidden w-px bg-gradient-to-b from-violet-400/50 via-white/10 to-transparent sm:block" />

          {experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.role}`} delay={index * 0.08}>
              <article className="group relative sm:pl-14">
                {/* Timeline marker */}
                <div className="absolute left-[12px] top-10 hidden h-[15px] w-[15px] rounded-full border-[3px] border-[#09090d] bg-violet-400 shadow-[0_0_20px_rgba(167,139,250,0.45)] sm:block" />

                <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] transition-all duration-500 hover:border-violet-400/30">
                  <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-violet-500/[0.035] blur-[100px] transition-all duration-700 group-hover:bg-violet-500/[0.10]" />

                  <div className="relative">
                    {/* Company and role */}
                    <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
                      <div className="flex flex-col justify-between border-b border-white/[0.08] p-7 sm:p-10 lg:border-b-0 lg:border-r">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/[0.08] text-violet-300 transition-all duration-500 group-hover:border-violet-400/40 group-hover:bg-violet-400/[0.13]">
                              <BriefcaseBusiness size={21} />
                            </div>

                            <span className="rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                              {item.type}
                            </span>
                          </div>

                          <div className="mt-12">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/30">
                              Organization
                            </p>

                            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                              {item.company}
                            </h3>

                            <p className="mt-3 text-lg text-violet-300">
                              {item.role}
                            </p>
                          </div>
                        </div>

                        <div className="mt-12 flex items-center gap-3 border-t border-white/[0.08] pt-6 text-sm text-white/45">
                          <CalendarDays
                            size={16}
                            className="shrink-0 text-violet-300"
                          />
                          {item.period}
                        </div>
                      </div>

                      {/* Professional overview */}
                      <div className="p-7 sm:p-10">
                        <div className="mb-8 flex items-center justify-between">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
                            Professional overview
                          </span>

                          <span className="font-mono text-xs text-white/25">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <p className="max-w-2xl text-base leading-8 text-white/65">
                          {item.description}
                        </p>

                        <div className="mt-9">
                          <div className="mb-5 flex items-center gap-3">
                            <CheckCircle2
                              size={17}
                              className="text-violet-300"
                            />
                            <h4 className="text-sm font-semibold text-white/85">
                              Key contributions
                            </h4>
                          </div>

                          <StaggerChildren className="space-y-4" stagger={0.09}>
                            {item.highlights.map((highlight) => (
                              <StaggerItem key={highlight}>
                                <div className="flex gap-3">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/70" />
                                  <p className="text-sm leading-7 text-white/50">
                                    {highlight}
                                  </p>
                                </div>
                              </StaggerItem>
                            ))}
                          </StaggerChildren>
                        </div>
                      </div>
                    </div>

                    {/* Project context */}
                    <div className="border-t border-white/[0.08] bg-white/[0.015] p-7 sm:p-10">
                      <Reveal>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-violet-300">
                            <Layers3 size={18} />
                          </div>

                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                              Project context
                            </p>
                            <h4 className="mt-1 text-lg font-semibold text-white">
                              {item.projectTitle}
                            </h4>
                          </div>
                        </div>
                      </Reveal>

                      <Reveal delay={0.08}>
                        <p className="mt-6 max-w-4xl text-sm leading-8 text-white/50">
                          {item.projectOverview}
                        </p>
                      </Reveal>

                      {item.projectSlug && (
                        <Reveal delay={0.12}>
                          <Link
                            href={`/projects/${item.projectSlug}`}
                            className="group/link mt-6 inline-flex items-center gap-2 text-sm font-medium text-violet-300 transition-colors duration-300 hover:text-white"
                          >
                            Explore project case study
                            <ArrowUpRight
                              size={16}
                              className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                            />
                          </Link>
                        </Reveal>
                      )}
                    </div>

                    {/* Technical responsibilities */}
                    <div className="border-t border-white/[0.08] p-7 sm:p-10">
                      <Reveal>
                        <div className="mb-9">
                          <div className="mb-3 flex items-center gap-3">
                            <span className="h-px w-7 bg-violet-400" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-300">
                              Technical contributions
                            </span>
                          </div>

                          <h4 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                            Areas of responsibility.
                          </h4>

                          <p className="mt-3 max-w-xl text-sm leading-7 text-white/40">
                            A closer look at the technical areas and
                            application features I contributed to during
                            this internship.
                          </p>
                        </div>
                      </Reveal>

                      <StaggerChildren
                        className="grid gap-4 md:grid-cols-2"
                        stagger={0.1}
                      >
                        {item.responsibilities.map((section, sectionIndex) => {
                          const Icon =
                            sectionIcons[sectionIndex % sectionIcons.length];

                          return (
                            <StaggerItem key={section.title}>
                              <div className="group/responsibility h-full rounded-2xl border border-white/[0.08] bg-[#0d0d13] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/25 sm:p-7">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/[0.07] text-violet-300 transition-colors duration-300 group-hover/responsibility:bg-violet-400/[0.13]">
                                    <Icon size={18} />
                                  </div>

                                  <span className="font-mono text-xs tracking-widest text-white/25">
                                    {String(sectionIndex + 1).padStart(2, "0")}
                                  </span>
                                </div>

                                <h5 className="mt-7 text-lg font-semibold tracking-tight text-white">
                                  {section.title}
                                </h5>

                                <p className="mt-3 text-sm leading-7 text-white/45">
                                  {section.description}
                                </p>

                                <div className="mt-6 space-y-4 border-t border-white/[0.07] pt-5">
                                  {section.points.map((point) => (
                                    <div key={point} className="flex gap-3">
                                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/70" />
                                      <p className="text-sm leading-7 text-white/50">
                                        {point}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </StaggerItem>
                          );
                        })}
                      </StaggerChildren>
                    </div>

                    {/* Technologies */}
                    <div className="border-t border-white/[0.08] bg-white/[0.015] p-7 sm:p-10">
                      <Reveal>
                        <div className="flex items-center gap-3">
                          <Code2 size={18} className="text-violet-300" />
                          <h4 className="text-sm font-semibold text-white/85">
                            Technologies & tools
                          </h4>
                        </div>
                      </Reveal>

                      <StaggerChildren
                        className="mt-6 flex flex-wrap gap-2.5"
                        stagger={0.045}
                      >
                        {item.technologies.map((technology) => (
                          <StaggerItem key={technology}>
                            <span className="inline-flex rounded-full border border-white/[0.09] bg-white/[0.035] px-4 py-2 text-xs font-medium text-white/55 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-violet-400/[0.06] hover:text-violet-200">
                              {technology}
                            </span>
                          </StaggerItem>
                        ))}
                      </StaggerChildren>
                    </div>

                    {/* Key learnings */}
                    <div className="border-t border-white/[0.08] p-7 sm:p-10">
                      <Reveal>
                        <div className="mb-7 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/[0.07] text-violet-300">
                            <Lightbulb size={18} />
                          </div>

                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                              Professional development
                            </p>
                            <h4 className="mt-1 text-lg font-semibold">
                              Key learnings.
                            </h4>
                          </div>
                        </div>
                      </Reveal>

                      <StaggerChildren
                        className="grid gap-5 sm:grid-cols-2"
                        stagger={0.08}
                      >
                        {item.keyLearnings.map((learning) => (
                          <StaggerItem key={learning}>
                            <div className="flex gap-3">
                              <CheckCircle2
                                size={16}
                                className="mt-1 shrink-0 text-violet-300/70"
                              />
                              <p className="text-sm leading-7 text-white/50">
                                {learning}
                              </p>
                            </div>
                          </StaggerItem>
                        ))}
                      </StaggerChildren>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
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
                    What&apos;s next
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                  Every experience
                  <br />
                  <span className="text-white/30">
                    is another opportunity to grow.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-7 max-w-xl text-sm leading-8 text-white/45 sm:text-base">
                  I&apos;m interested in opportunities where I can
                  contribute, keep learning, and build meaningful software.
                </p>
              </Reveal>
            </div>

            <Reveal direction="left" delay={0.2}>
              <Link
                href="/contact"
                className="group inline-flex w-fit items-center gap-4 border-b border-violet-400/40 pb-3 text-sm font-medium text-white transition-colors duration-300 hover:border-violet-300"
              >
                Let&apos;s connect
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
                Harsh Dhobi — Experience
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
