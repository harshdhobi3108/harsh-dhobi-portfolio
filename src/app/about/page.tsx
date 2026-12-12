import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  UserRound,
  Layers3,
  Sparkles,
  Compass,
  Download,
} from "lucide-react";

import { siteConfig } from "@/data/site";
import { education } from "@/data/education";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Harsh Dhobi, a Computer Engineering graduate from CHARUSAT, Gujarat, with an interest in software engineering, full-stack development, backend systems, and practical application development.",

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
  },
  {
    number: "02",
    title: "Backend & Database Systems",
    description:
      "Developing application functionality and working with database systems to support reliable digital products.",
  },
  {
    number: "03",
    title: "Data Analytics",
    description:
      "Exploring predictive analytics and building applications that make analytical insights easier to understand.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#09090d] text-white">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-violet-600/[0.09] blur-[140px]" />

        <div className="portfolio-container relative py-24 md:py-36">
          <div className="grid gap-16 lg:grid-cols-[1.5fr_0.7fr] lg:items-end">

            <div>
              <div className="eyebrow mb-8 flex items-center gap-2">
                <UserRound size={15} />
                About Me
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white md:text-7xl">
                Building with
                <br />
                curiosity. Creating
                <br />
                <span className="accent-gradient-text">
                  with purpose.
                </span>
              </h1>

              <p className="mt-9 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg md:leading-9">
                I'm {siteConfig.name}, a Computer Engineering graduate from
                CHARUSAT, Gujarat. I'm interested in software engineering,
                full-stack development, and creating practical digital
                products that solve real problems.
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-zinc-500 md:text-base">
                My journey has involved building web applications, working
                with databases, exploring application architecture, and
                developing an enterprise-oriented predictive analytics
                project. I enjoy learning through hands-on development
                and turning ideas into working software.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
                >
                  Explore my work
                  <ArrowUpRight size={16} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-violet-400/50 hover:bg-white/[0.04]"
                >
                  Get in touch
                  <ArrowUpRight size={16} />
                </Link>
                
                <a
                  href="/resume.pdf"
                  download="Harsh-Dhobi-CV.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-violet-400/30 bg-violet-500/10 px-5 py-3 text-sm font-medium text-white transition hover:border-violet-400/60 hover:bg-violet-500/20"
                >
                  <Download size={16} />
                  Download CV
                </a>

              </div>
            </div>

            {/* Profile Snapshot */}
            <aside className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 md:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                  Profile Overview
                </span>
                <Sparkles size={17} className="text-violet-400" />
              </div>

              <div className="mt-9 border-b border-white/[0.08] pb-6">
                <p className="text-xs text-zinc-500">Name</p>
                <p className="mt-2 text-lg font-medium text-white">
                  {siteConfig.name}
                </p>
              </div>

              <div className="border-b border-white/[0.08] py-6">
                <p className="text-xs text-zinc-500">Professional Focus</p>
                <p className="mt-2 text-lg font-medium text-white">
                  {siteConfig.title}
                </p>
              </div>

              <div className="border-b border-white/[0.08] py-6">
                <p className="text-xs text-zinc-500">Based In</p>
                <p className="mt-2 text-lg font-medium text-white">
                  {siteConfig.location}
                </p>
              </div>

              <div className="pt-6">
                <p className="text-xs text-zinc-500">Current Availability</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-sm font-medium text-zinc-200">
                    {siteConfig.availability}
                  </span>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* Education */}
      <section className="border-b border-white/[0.07] py-24 md:py-28">
        <div className="portfolio-container">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.5fr]">

            <div>
              <p className="eyebrow flex items-center gap-2">
                <GraduationCap size={15} />
                01 / Education
              </p>

              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                The academic
                <br />
                foundation.
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-500">
                My academic background in Computer Engineering helped me
                develop a foundation in programming, software development,
                and computer science concepts.
              </p>
            </div>

            <div className="space-y-5">
              {education.map((item) => (
                <article
                  key={item.institution}
                  className="group rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition-all duration-300 hover:border-violet-400/30 md:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-medium text-violet-300">
                      {item.period}
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-zinc-400">
                      {item.score}
                    </span>
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold tracking-tight text-white">
                    {item.institution}
                  </h3>

                  <p className="mt-3 text-base text-zinc-300">
                    {item.degree} in {item.field}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-zinc-500">
                    {item.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-5">
                    <span className="text-xs text-zinc-500">
                      Academic Score
                    </span>
                    <span className="text-sm font-medium text-white">
                      {item.percentage}
                    </span>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Technical Background */}
      <section className="border-b border-white/[0.07] py-24 md:py-28">
        <div className="portfolio-container">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <Code2 size={15} />
                02 / Technical Background
              </p>

              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                The tools behind
                <br />
                my work.
              </h2>
            </div>

            <Link
              href="/skills"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-violet-300 transition-colors hover:text-violet-200"
            >
              Explore all skills
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <p className="mt-7 max-w-2xl text-sm leading-8 text-zinc-500 md:text-base">
            I work across different areas of software development, using
            programming languages, frameworks, databases, and tools to
            build and improve applications.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <article
                key={category.title}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-violet-400/30 hover:bg-white/[0.035]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-xs text-zinc-600">
                    {String(category.skills.length).padStart(2, "0")} skills
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-white">
                  {category.title}
                </h3>

                <p className="mt-3 min-h-[48px] text-xs leading-6 text-zinc-500">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.slice(0, 5).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.07] bg-white/[0.035] px-2.5 py-1.5 text-[11px] text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}

                  {category.skills.length > 5 && (
                    <span className="rounded-md px-2 py-1.5 text-[11px] text-violet-300">
                      +{category.skills.length - 5} more
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Areas of Interest */}
      <section className="border-b border-white/[0.07] py-24 md:py-28">
        <div className="portfolio-container">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.5fr]">

            <div>
              <p className="eyebrow flex items-center gap-2">
                <Layers3 size={15} />
                03 / Areas of Interest
              </p>

              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Where I focus
                <br />
                my curiosity.
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-500">
                I enjoy exploring different parts of software engineering
                and applying what I learn through practical projects.
              </p>
            </div>

            <div>
              {focusAreas.map((item) => (
                <article
                  key={item.number}
                  className="grid gap-4 border-b border-white/10 py-8 first:pt-0 sm:grid-cols-[60px_1fr]"
                >
                  <span className="font-mono text-sm text-violet-300">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-500">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Working Approach */}
      <section className="border-b border-white/[0.07] py-24 md:py-28">
        <div className="portfolio-container">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2">
              <Compass size={15} />
              04 / My Approach
            </p>

            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Learn by building.
              <br />
              Improve through practice.
            </h2>

            <p className="mt-6 text-sm leading-8 text-zinc-500 md:text-base">
              I believe practical development is an important part of
              becoming a better engineer. Working on projects helps me
              understand how technologies fit together, approach
              development challenges, and continuously improve my skills.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "Start by understanding the problem, requirements, and intended outcome.",
              },
              {
                number: "02",
                title: "Build",
                description:
                  "Apply suitable technologies and turn ideas into practical applications.",
              },
              {
                number: "03",
                title: "Improve",
                description:
                  "Review the result, identify limitations, and make meaningful improvements.",
              },
            ].map((item) => (
              <article
                key={item.number}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
              >
                <span className="font-mono text-xs text-violet-300">
                  {item.number}
                </span>

                <h3 className="mt-6 text-lg font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 md:py-28">
        <div className="portfolio-container">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] px-7 py-14 text-center md:px-16 md:py-20">
            <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-violet-500/[0.10] blur-[100px]" />

            <div className="relative">
              <p className="eyebrow">What's Next?</p>

              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Let's create something
                <br />
                <span className="accent-gradient-text">
                  worth building.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-zinc-500 md:text-base">
                I'm open to discussing software development opportunities,
                interesting projects, and professional collaborations.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
                >
                  Get in touch
                  <ArrowUpRight size={16} />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-violet-400/40 hover:bg-white/[0.04]"
                >
                  View projects
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07]">
        <div className="portfolio-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-600">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>

          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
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