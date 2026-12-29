
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  Code2,
  Database,
  Download,
  GraduationCap,
  Layers3,
  MapPin,
  Monitor,
  ShieldCheck,
  Terminal,
} from "lucide-react";

import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import {
  homeSkillGroups,
  totalSkills,
} from "@/data/skills";

import {
  Reveal,
  StaggerChildren,
  StaggerItem,
} from "@/components/reveal";

export const metadata: Metadata = {
  title: {
    absolute: "Harsh Dhobi — Software Engineer & Full-Stack Developer",
  },
  description:
    "I'm Harsh Dhobi, a software engineer from Gujarat, India. Explore my work in full-stack development, application engineering, and data-driven software.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Harsh Dhobi — Software Engineer",
    description:
      "Selected software projects, engineering experience, and the ideas behind my work.",
    url: "/",
    type: "website",
    siteName: "Harsh Dhobi",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Harsh Dhobi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Dhobi — Software Engineer",
    description:
      "Selected software projects, engineering experience, and the ideas behind my work.",
    images: ["/profile.jpg"],
  },
};

// Keep OptiPixel at the top of the featured work.
const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => {
    if (a.slug === "optipixel") return -1;
    if (b.slug === "optipixel") return 1;
    return 0;
  });

const certifications = [
  {
    number: "01",
    title: "Introduction to Java and Object-Oriented Programming",
    issuer: "University of Pennsylvania",
    platform: "Coursera",
    date: "September 21, 2023",
    focus: ["Java", "Object-Oriented Programming"],
    verificationUrl: "https://coursera.org/verify/8GWYXDVLKAUT",
    credentialId: "8GWYXDVLKAUT",
  },
  {
    number: "02",
    title: "Node.js & MongoDB: Developing Back-end Database Applications",
    issuer: "IBM",
    platform: "Coursera",
    date: "September 3, 2024",
    focus: ["Node.js", "MongoDB", "Backend Development"],
    verificationUrl: "https://coursera.org/verify/J7N8VJIBSJR4",
    credentialId: "J7N8VJIBSJR4",
  },
];

const iconMap = {
  code: Code2,
  monitor: Monitor,
  terminal: Terminal,
  database: Database,
  layers: Layers3,
  chart: ChartNoAxesCombined,
};

function SectionLabel({
  index,
  children,
}: {
  index: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
      <span className="font-mono text-violet-300">{index}</span>
      <span className="h-px w-8 bg-violet-300/50" />
      <span>{children}</span>
    </div>
  );
}

function Marquee() {
  const items = [
    "BUILD WITH INTENT",
    "ENGINEER WITH CURIOSITY",
    "DESIGN FOR PEOPLE",
    "SHIP REAL PRODUCTS",
  ];

  return (
    <div
      className="motion-marquee border-y border-white/[0.08] bg-[#100f14] py-4"
      aria-label="Software engineering, product development, and digital experiences"
    >
      <div className="motion-marquee-track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="motion-marquee-group" key={group}>
            {items.map((item) => (
              <span
                key={`${group}-${item}`}
                className="inline-flex items-center gap-[clamp(1.5rem,4vw,4rem)]"
              >
                <span>{item}</span>
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#0b0a0f]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
          backgroundSize: "76px 76px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <div
        aria-hidden="true"
        className="ambient-glow ambient-glow-slow -right-40 top-10 h-[550px] w-[550px]"
      />

      <div className="portfolio-container relative pb-16 pt-20 sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_340px] lg:gap-20">
          <div className="min-w-0">
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[0.07] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.15em] text-violet-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                  {siteConfig.availability}
                </span>

                <span className="text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                  Based in {siteConfig.location}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-12 font-mono text-xs tracking-[0.12em] text-zinc-500 sm:mt-16">
                SOFTWARE ENGINEER / FULL-STACK DEVELOPER
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <h1 className="mt-5 text-[clamp(4.4rem,10.5vw,9.7rem)] font-semibold leading-[0.82] tracking-[-0.095em] text-[#f1eff4]">
                Harsh
                <br />
                <span className="relative inline-block pl-[0.13em] text-violet-300">
                  Dhobi
                  <span className="text-zinc-600">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-12 grid gap-8 border-t border-white/[0.12] pt-7 sm:mt-16 sm:grid-cols-[1fr_auto] sm:items-end">
                <div className="max-w-xl">
                  <p className="text-xl font-medium leading-[1.45] tracking-[-0.045em] text-zinc-100 sm:text-2xl lg:text-[27px]">
                    I turn complex ideas into{" "}
                    <span className="text-violet-300">
                      software people can actually use.
                    </span>
                  </p>

                  <p className="mt-5 max-w-lg text-sm leading-8 text-zinc-500">
                    I build full-stack applications, connect systems,
                    work with data, and care about the details that
                    make a digital product useful beyond the demo.
                  </p>
                </div>

                <div className="flex flex-wrap gap-5 sm:flex-col sm:items-start">
                  <Link
                    href="#selected-work"
                    className="group inline-flex items-center gap-3 border-b border-violet-300/60 pb-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:text-violet-300"
                  >
                    Explore my work
                    <ArrowDownRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
                    />
                  </Link>

                  <a
                    href="/resume.pdf"
                    download="Harsh-Dhobi-CV.pdf"
                    className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-zinc-500 transition-colors hover:text-white"
                  >
                    <Download size={14} />
                    Download CV
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal direction="right" delay={0.2}>
            <div className="relative mx-auto w-full max-w-[340px] lg:mx-0">
              <div className="absolute -right-4 -top-4 h-24 w-24 border-r border-t border-violet-300/40" />
              <div className="absolute -bottom-4 -left-4 h-24 w-24 border-b border-l border-violet-300/40" />

              <div className="image-reveal relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#19151f]">
                <Image
                  src="/profile.jpg"
                  alt="Portrait of Harsh Dhobi"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a0f]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-violet-200">
                    A little about me
                  </p>
                  <p className="mt-2 text-lg font-medium tracking-tight text-white">
                    Building with purpose.
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Engineering · Product · Curiosity
                  </p>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-zinc-600">
                    Currently focused on
                  </p>
                  <p className="mt-2 text-xs text-zinc-300">
                    Full-stack product development
                  </p>
                </div>
                <MapPin size={17} className="text-violet-300" />
              </div>

              <div className="mt-5 flex items-center gap-5">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-link text-[10px] uppercase tracking-[0.13em] text-zinc-500"
                >
                  GitHub ↗
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-link text-[10px] uppercase tracking-[0.13em] text-zinc-500"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.1] pt-5 sm:mt-28">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
              Independent thinking. Practical engineering.
            </p>

            <Link
              href="#introduction"
              className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-zinc-500 transition-colors hover:text-violet-300"
            >
              Scroll to explore
              <ArrowDown
                size={14}
                className="transition-transform group-hover:translate-y-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section
      id="introduction"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#100f14] py-24 sm:py-32"
    >
      <div className="portfolio-container">
        <Reveal>
          <SectionLabel index="01">The person behind the code</SectionLabel>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal direction="left">
            <div>
              <h2 className="max-w-xl text-4xl font-medium leading-[1.08] tracking-[-0.07em] text-white sm:text-5xl lg:text-6xl">
                I like solving the{" "}
                <span className="text-violet-300">whole problem.</span>
              </h2>

              <p className="mt-8 max-w-sm text-sm leading-8 text-zinc-500">
                From understanding the requirement to shipping the
                finished feature, I enjoy seeing how all the pieces
                of a product fit together.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="space-y-6 lg:pt-2">
              <p className="text-lg leading-9 tracking-[-0.025em] text-zinc-200">
                I&apos;m a Computer Engineering graduate from
                CHARUSAT. My work sits across full-stack web
                development, database-driven applications, and
                data-oriented software.
              </p>

              <p className="text-sm leading-8 text-zinc-500">
                I enjoy building things that solve practical problems:
                applications with real workflows, thoughtful interfaces,
                reliable backend logic, and data that supports better
                decisions. I&apos;m interested in understanding not
                just how something works, but why it should work that way.
              </p>

              <p className="text-sm leading-8 text-zinc-500">
                I care about clean implementation, useful details,
                maintainable systems, and the experience of the person
                using what I build.
              </p>

              <Link
                href="/about"
                className="group inline-flex items-center gap-3 border-b border-violet-300/40 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-300 transition-colors hover:text-white"
              >
                More about my background
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        <StaggerChildren
          className="mt-20 grid grid-cols-2 border-y border-white/[0.1] sm:grid-cols-4"
          delay={0.05}
          stagger={0.1}
        >
          {[
            {
              value: String(featuredProjects.length).padStart(2, "0"),
              label: "Featured projects",
            },
            {
              value: String(totalSkills).padStart(2, "0"),
              label: "Technologies",
            },
            { value: "02", label: "Internship experiences" },
            { value: "01", label: "Engineering degree" },
          ].map((item, index) => (
            <StaggerItem key={item.label}>
              <div
                className={`py-7 sm:py-8 ${
                  index % 2 === 0 ? "pr-5" : "pl-5 sm:pl-8"
                } ${
                  index < 2
                    ? "border-b border-white/[0.08] sm:border-b-0"
                    : ""
                } ${
                  index === 1 || index === 3
                    ? "border-l border-white/[0.08] sm:pl-8"
                    : ""
                } ${
                  index === 2
                    ? "sm:border-l sm:border-white/[0.08] sm:pl-8"
                    : ""
                }`}
              >
                <p className="text-3xl font-medium tracking-[-0.07em] text-white sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-zinc-600 sm:text-[10px]">
                  {item.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section
      id="selected-work"
      className="scroll-mt-24 bg-[#0b0a0f] py-24 sm:py-32"
    >
      <div className="portfolio-container">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <Reveal>
            <div>
              <SectionLabel index="02">Selected work / 2025—2026</SectionLabel>
              <h2 className="mt-8 max-w-2xl text-4xl font-medium leading-[1.04] tracking-[-0.075em] text-white sm:text-5xl lg:text-7xl">
                Things I&apos;ve{" "}
                <span className="text-violet-300">put into the world.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <Link
              href="/projects"
              className="group inline-flex w-fit items-center gap-3 border-b border-white/20 pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-400 transition-colors hover:border-violet-300 hover:text-violet-300"
            >
              View all projects
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>

        <StaggerChildren
          className="mt-16 space-y-20 sm:mt-20 sm:space-y-28"
          delay={0.05}
          stagger={0.16}
        >
          {featuredProjects.map((project, index) => {
            const preview = project.screenshots?.[0];
            const reverse = index % 2 !== 0;

            return (
              <StaggerItem key={project.slug}>
                <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Explore ${project.title} case study`}
                    className={`project-card relative block min-w-0 border border-white/[0.1] bg-[#15131a] lg:col-span-7 ${
                      reverse ? "lg:col-start-6 lg:row-start-1" : ""
                    }`}
                  >
                    <div className="relative aspect-[1.35/1] overflow-hidden sm:aspect-[1.5/1]">
                      {preview ? (
                        <Image
                          src={preview.src}
                          alt={
                            preview.alt ||
                            `${project.title} application preview`
                          }
                          fill
                          sizes="(max-width: 1024px) 100vw, 65vw"
                          className="object-contain bg-[#121116] p-3 sm:p-6"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                          Project preview unavailable
                        </div>
                      )}

                      <div className="absolute left-4 top-4 flex items-center gap-2 border border-white/10 bg-[#0b0a0f]/80 px-3 py-2 backdrop-blur">
                        <span className="project-number font-mono text-[9px] text-violet-300">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.14em] text-zinc-300">
                          Featured project
                        </span>
                      </div>

                      <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#0b0a0f]/80 text-white backdrop-blur transition-all duration-300 group-hover:border-violet-300 group-hover:bg-violet-300 group-hover:text-black">
                        <ArrowUpRight
                          size={19}
                          className="project-arrow"
                        />
                      </div>
                    </div>
                  </Link>

                  <div
                    className={`min-w-0 lg:col-span-5 ${
                      reverse
                        ? "lg:col-start-1 lg:row-start-1 lg:pl-0"
                        : "lg:pl-3"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="project-number font-mono text-[10px] text-violet-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px w-7 bg-white/20" />
                      <span className="text-[9px] uppercase tracking-[0.15em] text-zinc-600">
                        {project.year}
                      </span>
                    </div>

                    <p className="mt-7 text-[9px] font-semibold uppercase tracking-[0.16em] text-violet-300">
                      {project.category}
                    </p>

                    <h3 className="mt-3 text-3xl font-medium tracking-[-0.065em] text-white transition-colors group-hover:text-violet-200 sm:text-4xl lg:text-5xl">
                      {project.title}
                    </h3>

                    <p className="mt-5 text-sm leading-8 text-zinc-500">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 5).map((technology) => (
                        <span
                          key={technology}
                          className="border border-white/[0.1] px-3 py-2 text-[9px] text-zinc-400"
                        >
                          {technology}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="px-2 py-2 font-mono text-[9px] text-zinc-600">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>

                    <div className="mt-9 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/link inline-flex items-center gap-3 border-b border-violet-300/50 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-300 transition-colors hover:text-white"
                      >
                        Explore case study
                        <ArrowUpRight
                          size={14}
                          className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                        />
                      </Link>

                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.13em] text-zinc-500 transition-colors hover:text-white"
                        >
                          Live application
                          <ArrowUpRight size={13} />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.13em] text-zinc-500 transition-colors hover:text-white"
                        >
                          GitHub
                          <Code2 size={13} />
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
  );
}

function Toolkit() {
  return (
    <section
      id="toolkit"
      className="scroll-mt-24 border-y border-white/[0.08] bg-[#100f14] py-24 sm:py-32"
    >
      <div className="portfolio-container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal direction="left">
            <div>
              <SectionLabel index="03">The technical toolkit</SectionLabel>

              <h2 className="mt-8 max-w-md text-4xl font-medium leading-[1.08] tracking-[-0.07em] text-white sm:text-5xl lg:text-6xl">
                Tools are useful.
                <br />
                <span className="text-violet-300">
                  Knowing when to use them
                </span>{" "}
                matters more.
              </h2>

              <p className="mt-7 max-w-sm text-sm leading-8 text-zinc-500">
                A practical collection of languages, frameworks, databases,
                and tools I&apos;ve worked with across my projects.
              </p>

              <div className="mt-12 border-l border-violet-300/40 pl-5">
                <p className="font-mono text-4xl tracking-[-0.07em] text-white">
                  {totalSkills}
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                  Technologies across my toolkit
                </p>
              </div>

              <Link
                href="/skills"
                className="group mt-9 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-300 transition-colors hover:text-white"
              >
                Explore all skills
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </Reveal>

          <StaggerChildren
            className="border-t border-white/[0.1]"
            delay={0.05}
            stagger={0.12}
          >
            {homeSkillGroups.map((group) => {
              const Icon = iconMap[group.icon];

              return (
                <StaggerItem key={group.id}>
                  <div className="group grid gap-5 border-b border-white/[0.1] py-7 sm:grid-cols-[54px_1fr] sm:gap-7 sm:py-8">
                    <div className="flex h-11 w-11 items-center justify-center border border-white/10 text-violet-300 transition-colors group-hover:border-violet-300/40 group-hover:bg-violet-300/[0.07]">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-lg font-medium tracking-tight text-white">
                          {group.title}
                        </h3>
                        <span className="font-mono text-[9px] text-zinc-600">
                          {String(group.technologies.length).padStart(2, "0")} ITEMS
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-zinc-600">
                        {group.subtitle}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                        {group.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="text-xs text-zinc-400 transition-colors hover:text-violet-300"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-[#0b0a0f] py-24 sm:py-32"
    >
      <div className="portfolio-container">
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <Reveal>
            <div>
              <SectionLabel index="04">Experience & education</SectionLabel>
              <h2 className="mt-8 max-w-xl text-4xl font-medium leading-[1.08] tracking-[-0.07em] text-white sm:text-5xl lg:text-6xl">
                Learning by{" "}
                <span className="text-violet-300">doing.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/experience"
              className="group inline-flex w-fit items-center gap-3 border-b border-white/20 pb-2 text-[10px] uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:border-violet-300 hover:text-violet-300"
            >
              Full experience
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <Reveal>
              <div className="mb-7 flex items-center gap-3">
                <BriefcaseBusiness size={16} className="text-violet-300" />
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  Professional experience
                </h3>
              </div>
            </Reveal>

            <StaggerChildren className="border-t border-white/[0.1]" stagger={0.14}>
              {experience.map((item, index) => (
                <StaggerItem key={`${item.company}-${item.role}`}>
                  <article className="grid gap-5 border-b border-white/[0.1] py-8 sm:grid-cols-[130px_1fr] sm:gap-8">
                    <div>
                      <p className="font-mono text-[10px] text-violet-300">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-3 text-[10px] leading-5 text-zinc-600">
                        {item.period}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[9px] uppercase tracking-[0.14em] text-violet-300">
                          {item.type}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-zinc-700" />
                        <span className="text-[10px] text-zinc-500">
                          {item.company}
                        </span>
                      </div>

                      <h4 className="mt-3 text-xl font-medium tracking-[-0.04em] text-white sm:text-2xl">
                        {item.role}
                      </h4>

                      {item.projectTitle && (
                        <p className="mt-2 text-xs text-zinc-400">
                          Project: {item.projectTitle}
                        </p>
                      )}

                      <p className="mt-4 text-sm leading-7 text-zinc-500">
                        {item.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.technologies.slice(0, 6).map((technology) => (
                          <span
                            key={technology}
                            className="border border-white/[0.09] px-2.5 py-1.5 text-[9px] text-zinc-500"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>

          <div>
            <Reveal>
              <div className="mb-7 flex items-center gap-3">
                <GraduationCap size={17} className="text-violet-300" />
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  Education
                </h3>
              </div>
            </Reveal>

            <StaggerChildren className="border-t border-white/[0.1]" stagger={0.14}>
              {education.map((item) => (
                <StaggerItem key={item.institution}>
                  <article className="border-b border-white/[0.1] py-8">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-violet-300">
                      {item.period}
                    </p>

                    <h4 className="mt-5 text-2xl font-medium tracking-[-0.05em] text-white">
                      {item.degree}
                    </h4>

                    <p className="mt-2 text-sm text-zinc-300">
                      {item.field}
                    </p>

                    <p className="mt-4 text-xs uppercase tracking-[0.12em] text-zinc-500">
                      {item.institution}
                    </p>

                    <div className="mt-8 flex items-end justify-between border-t border-white/[0.08] pt-5">
                      <div>
                        <p className="font-mono text-3xl tracking-[-0.06em] text-white">
                          {item.score}
                        </p>
                        <p className="mt-2 text-[9px] uppercase tracking-[0.14em] text-zinc-600">
                          Academic performance
                        </p>
                      </div>
                      <GraduationCap
                        size={25}
                        strokeWidth={1.2}
                        className="text-violet-300"
                      />
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerChildren>

            <Reveal delay={0.15}>
              <div className="mt-8 border border-white/[0.09] bg-white/[0.02] p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-zinc-600">
                  What I value
                </p>
                <p className="mt-4 text-lg leading-8 tracking-[-0.03em] text-zinc-200">
                  Curiosity, consistent learning, thoughtful engineering,
                  and building things that are genuinely useful.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-24 border-y border-white/[0.08] bg-[#100f14] py-24 sm:py-32"
    >
      <div className="portfolio-container">
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <Reveal>
            <div>
              <SectionLabel index="05">Continuous learning</SectionLabel>
              <h2 className="mt-8 text-4xl font-medium leading-[1.08] tracking-[-0.07em] text-white sm:text-5xl lg:text-6xl">
                Knowledge,{" "}
                <span className="text-violet-300">put to practice.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-500">
                Selected courses and credentials that have contributed
                to my understanding of programming and backend development.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="font-mono text-3xl tracking-[-0.06em] text-violet-300">
              02
            </span>
          </Reveal>
        </div>

        <StaggerChildren
          className="mt-14 grid gap-5 lg:grid-cols-2"
          delay={0.05}
          stagger={0.14}
        >
          {certifications.map((certificate) => (
            <StaggerItem key={certificate.number}>
              <article className="group h-full border border-white/[0.1] bg-[#0c0b10] p-6 transition-colors duration-300 hover:border-violet-300/40 sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.16em] text-violet-300">
                      {certificate.platform} / {certificate.issuer}
                    </p>
                    <h3 className="mt-5 max-w-lg text-xl font-medium leading-[1.35] tracking-[-0.04em] text-white sm:text-2xl">
                      {certificate.title}
                    </h3>
                  </div>

                  <span className="font-mono text-[10px] text-zinc-600">
                    {certificate.number}
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {certificate.focus.map((item) => (
                    <span
                      key={item}
                      className="border border-white/[0.1] px-3 py-2 text-[9px] text-zinc-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.14em] text-zinc-600">
                      Completed
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-xs text-zinc-400">
                      <CalendarDays size={13} className="text-violet-300" />
                      {certificate.date}
                    </p>
                  </div>

                  <a
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-violet-300 transition-colors hover:text-white"
                  >
                    <ShieldCheck size={14} />
                    Verify credential
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <Reveal delay={0.15}>
          <p className="mt-6 text-[10px] leading-6 text-zinc-600">
            Online course certificates. Credential verification is
            available through the respective Coursera links.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#0b0a0f] py-24 sm:py-32"
    >
      <div className="portfolio-container">
        <Reveal>
          <div className="relative overflow-hidden border border-white/[0.12] bg-[#15121c] px-7 py-14 sm:px-12 sm:py-20 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-48 h-[500px] w-[500px] rounded-full border border-violet-300/[0.12]"
            />
            <div
              aria-hidden="true"
              className="ambient-glow ambient-glow-slow -right-10 -top-24 h-[350px] w-[350px]"
            />

            <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <SectionLabel index="06">Have something in mind?</SectionLabel>

                <h2 className="mt-10 text-5xl font-medium leading-[0.98] tracking-[-0.08em] text-white sm:text-6xl lg:text-8xl">
                  Let&apos;s make
                  <br />
                  something{" "}
                  <span className="text-violet-300">meaningful.</span>
                </h2>

                <p className="mt-7 max-w-lg text-sm leading-8 text-zinc-400">
                  Open to interesting software projects, collaboration,
                  and professional opportunities. If you have an idea
                  worth building, let&apos;s talk.
                </p>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="interactive-link mt-8 inline-flex items-center gap-3 text-sm text-zinc-200"
                >
                  {siteConfig.email}
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <Link
                href="/contact"
                className="group inline-flex h-14 w-fit items-center gap-5 bg-violet-300 px-7 text-xs font-semibold uppercase tracking-[0.13em] text-[#100d16] transition-colors hover:bg-white"
              >
                Start a conversation
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            <div className="relative mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.1] pt-5">
              <p className="text-[9px] uppercase tracking-[0.17em] text-zinc-600">
                Gujarat, India · Available for opportunities
              </p>

              <div className="flex items-center gap-5">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-link text-[9px] uppercase tracking-[0.14em] text-zinc-500"
                >
                  GitHub ↗
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-link text-[9px] uppercase tracking-[0.14em] text-zinc-500"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Hero />
      <Marquee />
      <Introduction />
      <SelectedWork />
      <Toolkit />
      <ExperienceSection />
      <Certifications />
      <Contact />
    </main>
  );
}
