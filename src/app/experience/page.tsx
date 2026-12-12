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
} from "lucide-react";

import { experience } from "@/data/experience";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Explore the professional experience and internships of Harsh Dhobi, including web development, full-stack applications, AI integration, and predictive analytics projects.",
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: "Professional Experience | Harsh Dhobi",
    description:
      "Discover Harsh Dhobi's professional journey, internship experience, practical development work, and technical contributions.",
    url: "/experience",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Professional Experience | Harsh Dhobi",
    description:
      "Explore Harsh Dhobi's internships, development experience, and practical software engineering work.",
  },
};

const appliedSkills = [
  {
    number: "01",
    name: "Next.js",
    description: "Building responsive and modern web interfaces.",
  },
  {
    number: "02",
    name: "MongoDB",
    description: "Backend functionality and database integration.",
  },
  {
    number: "03",
    name: "Python & Streamlit",
    description: "Developing interactive analytical applications.",
  },
  {
    number: "04",
    name: "AI Integration",
    description: "Integrating AI-powered features into web applications.",
  },
];

export default function ExperiencePage() {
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
                  Professional journey
                </span>
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Experience that
                <br />
                <span className="text-white/35">turns learning</span>
                <br />
                into practice.
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
                A look at my professional experience, the systems I have
                contributed to, and the technologies I have worked with.
              </p>
            </div>

            <div className="relative border-l border-white/10 pl-7 lg:ml-auto lg:w-full lg:max-w-sm">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/35">
                Experience overview
              </span>

              <div className="mt-6 flex items-end gap-4">
                <span className="text-7xl font-semibold tracking-[-0.07em] text-white">
                  {String(experience.length).padStart(2, "0")}
                </span>
                <span className="pb-2 text-sm text-white/45">
                  Internship
                  <br />
                  experiences
                </span>
              </div>

              <div className="mt-7 h-px w-full bg-white/10" />

              <p className="mt-5 text-sm leading-7 text-white/40">
                Focused on practical development, analytical applications,
                and building useful software solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-violet-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
                01 / Experience
              </span>
            </div>

            <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Where I&apos;ve worked.
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-white/40">
            Practical exposure through development work, analytical projects,
            and collaborative problem-solving.
          </p>
        </div>

        <div className="space-y-7">
          {experience.map((item, index) => (
            <article
              key={`${item.company}-${item.role}`}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#101016] transition-colors duration-300 hover:border-violet-400/30"
            >
              <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-violet-500/[0.07] blur-[100px] transition-opacity duration-500 group-hover:bg-violet-500/[0.12]" />

              <div className="relative grid lg:grid-cols-[0.85fr_1.15fr]">
                {/* Company panel */}
                <div className="flex flex-col justify-between border-b border-white/[0.08] p-7 sm:p-10 lg:border-b-0 lg:border-r">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/[0.09] text-violet-300">
                        <BriefcaseBusiness size={21} />
                      </div>

                      <span className="rounded-full border border-violet-400/20 bg-violet-400/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                        {item.type}
                      </span>
                    </div>

                    <div className="mt-12">
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
                        Organization
                      </p>

                      <h3 className="mt-4 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
                        {item.company}
                      </h3>

                      <p className="mt-3 text-lg text-violet-300">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="mt-12 flex items-center gap-3 border-t border-white/[0.08] pt-6 text-sm text-white/45">
                    <CalendarDays size={16} className="text-violet-300" />
                    {item.period}
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="p-7 sm:p-10">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
                      Role overview
                    </span>
                    <span className="text-xs text-white/20">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="max-w-2xl text-base leading-8 text-white/65">
                    {item.description}
                  </p>

                  <div className="mt-10">
                    <h4 className="mb-6 text-sm font-semibold text-white/85">
                      Key contributions
                    </h4>

                    <div className="space-y-5">
                      {item.highlights.map((highlight, highlightIndex) => (
                        <div
                          key={highlightIndex}
                          className="flex gap-4"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-1 shrink-0 text-violet-300"
                          />
                          <p className="text-sm leading-7 text-white/50">
                            {highlight}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {item.projectSlug && item.projectTitle && (
                    <div className="mt-10 border-t border-white/[0.08] pt-7">
                      <Link
                        href={`/projects/${item.projectSlug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-violet-300 transition-colors hover:text-white"
                      >
                        Explore {item.projectTitle}
                        <ArrowUpRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="border-y border-white/[0.08] bg-[#0d0d13]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
          <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-violet-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
                  02 / Applied skills
                </span>
              </div>

              <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Tools behind
                <br />
                the work.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/40">
              Technologies and concepts connected to my internship work and
              practical development experience.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
            {appliedSkills.map((skill) => (
              <div
                key={skill.number}
                className="group bg-[#101016] p-7 transition-colors duration-300 hover:bg-[#15141e] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-white/25">
                    {skill.number}
                  </span>
                  <Code2
                    size={18}
                    className="text-violet-300/60 transition-colors group-hover:text-violet-300"
                  />
                </div>

                <h3 className="mt-9 text-xl font-semibold tracking-tight">
                  {skill.name}
                </h3>

                <p className="mt-3 max-w-xs text-sm leading-7 text-white/40">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#111018] px-7 py-12 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-500/[0.13] blur-[100px]" />

          <div className="relative max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-violet-300">
              <Sparkles size={17} />
              <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                What&apos;s next
              </span>
            </div>

            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              Good work starts with
              <span className="text-white/35"> good collaboration.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-white/45 sm:text-base">
              I&apos;m interested in opportunities where I can contribute,
              keep learning, and build meaningful software.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-violet-200"
            >
              Let&apos;s connect
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Explore selected work
            <Layers3 size={14} />
          </Link>
        </div>
      </footer>
    </main>
  );
}