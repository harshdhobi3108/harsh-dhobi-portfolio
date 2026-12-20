
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Sparkles,
  Compass,
  Download,
  Layers3,
} from "lucide-react";

import { siteConfig } from "@/data/site";
import { education } from "@/data/education";
import { skillCategories } from "@/data/skills";

import {
  Reveal,
  StaggerChildren,
  StaggerItem,
} from "@/components/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Harsh Dhobi, a Computer Engineering graduate from CHARUSAT, Gujarat, interested in software engineering, full-stack development, backend systems, and practical application development.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Harsh Dhobi | Software Engineer",
    description:
      "Discover Harsh Dhobi's academic background, technical interests, development approach, and journey in software engineering.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About Harsh Dhobi | Software Engineer",
    description:
      "Learn about Harsh Dhobi's education, technical background, and software development journey.",
  },
};

const focusAreas = [
  {
    number: "01",
    title: "Full-Stack Development",
    description:
      "Building web applications that connect responsive interfaces, application logic, APIs, and databases.",
    category: "APPLICATION DEVELOPMENT",
  },
  {
    number: "02",
    title: "Backend & Database Systems",
    description:
      "Developing application functionality and working with database systems to support reliable digital products.",
    category: "SYSTEMS & ARCHITECTURE",
  },
  {
    number: "03",
    title: "Data Analytics",
    description:
      "Exploring predictive analytics and building applications that make analytical insights easier to understand.",
    category: "DATA & INTELLIGENCE",
  },
];

const principles = [
  {
    number: "01",
    title: "Understand",
    description:
      "Start with the problem. Understand the requirements, constraints, and intended outcome before choosing a solution.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Choose suitable technologies and turn ideas into practical, working applications.",
  },
  {
    number: "03",
    title: "Improve",
    description:
      "Review the result, identify limitations, and continuously improve the quality of the solution.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#09090d] text-white">

      {/* HERO */}

      <section className="relative border-b border-white/[0.07]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 h-[520px] w-[520px] rounded-full bg-violet-600/[0.10] blur-[150px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-0 h-[350px] w-[350px] rounded-full bg-purple-600/[0.06] blur-[140px]"
        />

        <div className="portfolio-container relative pb-20 pt-24 md:pb-28 md:pt-36">

          <Reveal>
            <div className="mb-12 flex items-center gap-3">
              <span className="h-px w-9 bg-violet-400" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-violet-300">
                The person behind the code
              </span>
            </div>
          </Reveal>

          <div className="grid items-center gap-16 lg:grid-cols-[1fr_310px]">

            {/* INTRODUCTION */}

            <div>
              <Reveal delay={0.08}>
                <p className="mb-7 text-sm text-zinc-500">
                  Hello, I&apos;m {siteConfig.name}.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <h1 className="max-w-5xl text-[clamp(3.7rem,9vw,8rem)] font-semibold leading-[0.91] tracking-[-0.085em]">
                  I build
                  <br />
                  things that
                  <br />
                  <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-purple-500 bg-clip-text text-transparent">
                    matter.
                  </span>
                </h1>
              </Reveal>

              <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-2 md:gap-12">

                <Reveal delay={0.22}>
                  <p className="max-w-md text-base leading-8 text-zinc-300 md:text-lg">
                    I&apos;m a Computer Engineering graduate from CHARUSAT,
                    Gujarat, with an interest in software engineering and
                    building useful digital products.
                  </p>
                </Reveal>

                <Reveal delay={0.3}>
                  <div>
                    <p className="max-w-md text-sm leading-8 text-zinc-500">
                      From full-stack applications and backend systems to
                      databases and predictive analytics, I enjoy exploring
                      how technology comes together to solve real-world
                      problems.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        href="/projects"
                        className="group inline-flex items-center gap-3 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-violet-100"
                      >
                        Explore my work
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </Link>

                      <a
                        href="/resume.pdf"
                        download="Harsh-Dhobi-CV.pdf"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-violet-400/40 hover:text-white"
                      >
                        <Download size={15} />
                        Resume
                      </a>
                    </div>
                  </div>
                </Reveal>

              </div>
            </div>

            {/* PROFILE PHOTO */}

            <Reveal direction="right" delay={0.2}>
              <aside className="relative mx-auto w-full max-w-[310px]">

                <div className="relative aspect-[4/5] overflow-hidden border border-white/[0.10] bg-[#111019]">

                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(139,92,246,0.23),transparent_55%)]" />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.16) 1px,transparent 1px)",
                      backgroundSize: "38px 38px",
                    }}
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center">

                    <div className="group relative h-56 w-44 overflow-hidden border border-violet-300/20 bg-[#111019] shadow-[0_0_90px_rgba(139,92,246,0.16)] transition-transform duration-700 hover:scale-[1.03] sm:h-64 sm:w-52">

                      <Image
                        src="/profile.jpg"
                        alt="Harsh Dhobi - Software Developer"
                        fill
                        priority
                        sizes="(max-width: 640px) 176px, 208px"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090d]/50 via-transparent to-violet-500/[0.08]" />

                      <div className="pointer-events-none absolute inset-2 border border-white/10" />

                    </div>

                    <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-violet-300">
                      Software / Engineering
                    </p>
                  </div>

                  <div className="absolute left-5 top-5 font-mono text-[9px] text-zinc-600">
                    FIG. 001
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/[0.10] pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                      Personal profile
                    </span>
                    <Sparkles size={14} className="text-violet-400" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                  <span>Based in {siteConfig.location}</span>
                  <span>HD / 001</span>
                </div>

              </aside>
            </Reveal>

          </div>

          <Reveal delay={0.2}>
            <div className="mt-24 flex items-center justify-between border-t border-white/[0.07] pt-6">
              <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-600">
                Scroll to discover
              </span>
              <ArrowDown size={15} className="animate-bounce text-violet-400" />
            </div>
          </Reveal>

        </div>
      </section>


      {/* PROFILE DETAILS */}

      <section className="border-b border-white/[0.07] py-16 md:py-20">
        <div className="portfolio-container">

          <StaggerChildren
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.12}
          >
            {[
              {
                label: "Name",
                value: siteConfig.name,
              },
              {
                label: "Education",
                value: "Computer Engineering",
              },
              {
                label: "Location",
                value: siteConfig.location,
              },
              {
                label: "Availability",
                value: siteConfig.availability,
              },
            ].map((item, index) => (
              <StaggerItem key={item.label}>
                <div className="group border-l border-white/[0.12] pl-5 transition-colors duration-300 hover:border-violet-400">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                    0{index + 1} / {item.label}
                  </p>

                  <p className="mt-4 text-base font-medium text-zinc-200 transition-colors group-hover:text-violet-200">
                    {item.value}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>

        </div>
      </section>


      {/* EDUCATION */}

      <section className="border-b border-white/[0.07] py-24 md:py-32">
        <div className="portfolio-container">

          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">

            <Reveal>
              <div>
                <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300">
                  <GraduationCap size={15} />
                  01 / Education
                </p>

                <h2 className="mt-8 text-4xl font-semibold leading-[1.08] tracking-[-0.06em] md:text-6xl">
                  Where it
                  <br />
                  <span className="text-zinc-500">all began.</span>
                </h2>

                <p className="mt-8 max-w-sm text-sm leading-8 text-zinc-500">
                  My academic journey gave me a foundation in programming,
                  software development, and computer science concepts.
                  It also encouraged me to explore technology beyond
                  the classroom.
                </p>
              </div>
            </Reveal>

            <div>
              {education.map((item, index) => (
                <Reveal key={item.institution} delay={index * 0.12}>
                  <article className="group relative border-t border-white/[0.10] py-9 transition-colors duration-500 hover:border-violet-400/50 md:py-12">

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-xs text-violet-300">
                        {item.period}
                      </span>

                      <span className="border border-white/[0.10] px-3 py-1.5 text-[10px] text-zinc-400 transition-colors group-hover:border-violet-400/30 group-hover:text-violet-200">
                        {item.score}
                      </span>
                    </div>

                    <div className="mt-9 flex gap-5">
                      <span className="hidden font-mono text-xs text-zinc-700 sm:block">
                        0{index + 1}
                      </span>

                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-violet-200 md:text-3xl">
                          {item.institution}
                        </h3>

                        <p className="mt-3 text-sm text-zinc-300">
                          {item.degree} in {item.field}
                        </p>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-500">
                          {item.description}
                        </p>

                        <div className="mt-8 flex items-center gap-3">
                          <span className="h-px w-7 bg-violet-400/60" />
                          <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            Academic score
                          </span>
                          <span className="text-sm font-semibold text-white">
                            {item.percentage}
                          </span>
                        </div>
                      </div>
                    </div>

                  </article>
                </Reveal>
              ))}

              <div className="border-t border-white/[0.10]" />
            </div>

          </div>
        </div>
      </section>


      {/* TECHNICAL BACKGROUND */}

      <section className="border-b border-white/[0.07] py-24 md:py-32">
        <div className="portfolio-container">

          <Reveal>
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">

              <div>
                <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300">
                  <Code2 size={15} />
                  02 / Technical Background
                </p>

                <h2 className="mt-8 text-4xl font-semibold leading-[1.08] tracking-[-0.06em] md:text-6xl">
                  Tools for
                  <br />
                  <span className="text-zinc-500">turning ideas real.</span>
                </h2>
              </div>

              <Link
                href="/skills"
                className="group inline-flex w-fit items-center gap-3 border-b border-violet-400/30 pb-2 text-xs font-medium text-violet-300 transition-colors hover:border-violet-300 hover:text-white"
              >
                Explore all skills
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </div>

            <p className="mt-8 max-w-2xl text-sm leading-8 text-zinc-500">
              I work across different areas of software development,
              combining programming languages, frameworks, databases,
              and tools to build practical applications.
            </p>
          </Reveal>

          <div className="mt-16 border-t border-white/[0.10]">

            {skillCategories.map((category, index) => (
              <Reveal key={category.title} delay={index * 0.07}>
                <article className="group grid gap-5 border-b border-white/[0.10] py-8 transition-colors duration-300 hover:border-violet-400/40 md:grid-cols-[70px_1fr_1.2fr] md:items-start md:gap-8 md:py-10">

                  <span className="font-mono text-xs text-violet-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-violet-200">
                      {category.title}
                    </h3>

                    <p className="mt-3 text-xs text-zinc-600">
                      {String(category.skills.length).padStart(2, "0")} technologies
                    </p>
                  </div>

                  <div>
                    <p className="mb-4 max-w-md text-xs leading-6 text-zinc-500">
                      {category.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] text-zinc-300 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-500/[0.07] hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </article>
              </Reveal>
            ))}

          </div>
        </div>
      </section>


      {/* AREAS OF INTEREST */}

      <section className="border-b border-white/[0.07] py-24 md:py-32">
        <div className="portfolio-container">

          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

            <Reveal>
              <div>
                <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300">
                  <Layers3 size={15} />
                  03 / Areas of Interest
                </p>

                <h2 className="mt-8 text-4xl font-semibold leading-[1.08] tracking-[-0.06em] md:text-6xl">
                  What drives
                  <br />
                  <span className="text-zinc-500">my curiosity.</span>
                </h2>

                <p className="mt-8 max-w-sm text-sm leading-8 text-zinc-500">
                  Technology keeps evolving. I enjoy exploring different
                  engineering disciplines and applying what I learn
                  through real projects.
                </p>
              </div>
            </Reveal>

            <div className="space-y-0">
              {focusAreas.map((item, index) => (
                <Reveal key={item.number} delay={index * 0.12}>
                  <article className="group relative border-t border-white/[0.10] py-9 transition-colors duration-500 hover:border-violet-400/50 md:py-11">

                    <div className="flex items-start justify-between gap-5">

                      <div>
                        <span className="font-mono text-xs text-violet-300">
                          {item.number}
                        </span>

                        <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-violet-200 md:text-3xl">
                          {item.title}
                        </h3>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
                          {item.description}
                        </p>

                        <p className="mt-6 text-[9px] font-medium uppercase tracking-[0.2em] text-zinc-600">
                          {item.category}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={19}
                        className="mt-1 shrink-0 text-zinc-700 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                      />

                    </div>
                  </article>
                </Reveal>
              ))}
              <div className="border-t border-white/[0.10]" />
            </div>

          </div>
        </div>
      </section>


      {/* DEVELOPMENT APPROACH */}

      <section className="relative py-24 md:py-32">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-20 h-[400px] w-[400px] rounded-full bg-violet-600/[0.07] blur-[130px]"
        />

        <div className="portfolio-container relative">

          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

            <Reveal>
              <div>
                <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300">
                  <Compass size={15} />
                  04 / My Approach
                </p>

                <h2 className="mt-8 text-4xl font-semibold leading-[1.08] tracking-[-0.06em] md:text-6xl">
                  Better through
                  <br />
                  <span className="text-zinc-500">building.</span>
                </h2>

                <p className="mt-8 max-w-sm text-sm leading-8 text-zinc-500">
                  I believe becoming a better engineer is a continuous
                  process. Every project is an opportunity to understand
                  something new, solve a challenge, and improve the
                  way I build.
                </p>
              </div>
            </Reveal>

            <StaggerChildren
              className="border-t border-white/[0.10]"
              stagger={0.15}
            >
              {principles.map((item) => (
                <StaggerItem key={item.number}>
                  <article className="group grid gap-5 border-b border-white/[0.10] py-9 sm:grid-cols-[70px_1fr] md:py-11">

                    <span className="font-mono text-xs text-violet-300">
                      {item.number}
                    </span>

                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-violet-200">
                        {item.title}
                      </h3>

                      <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
                        {item.description}
                      </p>
                    </div>

                  </article>
                </StaggerItem>
              ))}
            </StaggerChildren>

          </div>

        </div>
      </section>


      {/* CLOSING NOTE */}

      <section className="border-t border-white/[0.07] bg-white/[0.015] py-12 md:py-16">
        <div className="portfolio-container">

          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-300">
                  Still in progress
                </p>

                <p className="mt-3 text-sm text-zinc-500">
                  Always learning. Always building. Always improving.
                </p>
              </div>

              <Link
                href="/projects"
                className="group inline-flex w-fit items-center gap-3 text-sm font-medium text-white transition-colors hover:text-violet-300"
              >
                See what I&apos;ve built
                <ArrowUpRight
                  size={16}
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
