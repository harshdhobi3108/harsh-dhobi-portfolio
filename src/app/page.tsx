import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  Code2,
  Database,
  Layers3,
  Monitor,
  Terminal,
  GraduationCap,
  BriefcaseBusiness,
  Download,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { education } from "@/data/education";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: {
    absolute: "Harsh Dhobi | Software Engineer & Full-Stack Developer",
  },
  description:
    "Explore the portfolio of Harsh Dhobi, a Computer Engineering graduate and software developer from Gujarat, India. Discover full-stack web applications, software projects, technical skills, certifications, and professional experience.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Harsh Dhobi | Software Engineer & Full-Stack Developer",
    description:
      "Discover Harsh Dhobi's software development portfolio, featuring full-stack applications, practical software projects, technical skills, certifications, and professional experience.",
    url: "/",
    type: "website",
    siteName: "Harsh Dhobi Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Harsh Dhobi - Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Dhobi | Software Engineer & Full-Stack Developer",
    description:
      "Explore software projects, technical skills, certifications, and professional experience by Harsh Dhobi.",
    images: ["/profile.jpg"],
  },
};

const skills = [
  {
    number: "01",
    title: "Programming",
    subtitle: "Languages & problem solving",
    icon: Code2,
    technologies: ["C++", "JavaScript", "TypeScript", "Python", "PHP"],
  },
  {
    number: "02",
    title: "Frontend",
    subtitle: "Interface development",
    icon: Monitor,
    technologies: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "Backend",
    subtitle: "Application development",
    icon: Terminal,
    technologies: ["Node.js", "REST APIs"],
  },
  {
    number: "04",
    title: "Data",
    subtitle: "Databases & analytics",
    icon: Database,
    technologies: ["MySQL", "MongoDB", "Streamlit"],
  },
  {
    number: "05",
    title: "Workflow",
    subtitle: "Tools & platforms",
    icon: Layers3,
    technologies: ["Git", "GitHub", "VS Code", "Vercel"],
  },
];

const technologyMarks: Record<string, string> = {
  "C++": "C++",
  React: "Re",
  "Next.js": "N",
  TypeScript: "TS",
  JavaScript: "JS",
  HTML: "5",
  CSS: "3",
  "Tailwind CSS": "TW",
  PHP: "PHP",
  "Node.js": "JS",
  "REST APIs": "API",
  MySQL: "SQL",
  MongoDB: "MDB",
  Python: "Py",
  Streamlit: "ST",
  Git: "Git",
  GitHub: "GH",
  "VS Code": "VS",
  Vercel: "V",
};

const featuredProjects = projects.filter((project) => project.featured);

const technologyCount = skills.reduce(
  (total, category) => total + category.technologies.length,
  0
);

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
    initials: "UP",
    category: "Programming",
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
    initials: "IBM",
    category: "Backend Development",
  },
];

function LinkedInIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function Eyebrow({
  children,
  number,
}: {
  children: React.ReactNode;
  number?: string;
}) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
      {number && <span className="font-mono text-violet-300">{number}</span>}
      <span className="h-px w-7 bg-violet-400/60" />
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#09090d]"
    >
      <div className="pointer-events-none absolute right-[-15%] top-[-25%] h-[700px] w-[700px] rounded-full border border-violet-300/[0.055]" />
      <div className="pointer-events-none absolute right-[-7%] top-[-12%] h-[520px] w-[520px] rounded-full border border-violet-300/[0.055]" />
      <div className="pointer-events-none absolute right-[4%] top-0 h-[350px] w-[350px] rounded-full bg-violet-600/[0.07] blur-[130px]" />

      <div className="portfolio-container relative grid min-h-[720px] items-center gap-14 pb-20 pt-24 lg:grid-cols-[1fr_270px] lg:gap-16 lg:py-28">
        <div>
          <div className="flex flex-wrap items-center gap-4">
            <Eyebrow>Software engineering portfolio</Eyebrow>
            <span className="h-1 w-1 rounded-full bg-zinc-700" />
            <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-500">
              India
            </span>
          </div>

          <h1 className="mt-12 text-[clamp(5rem,13vw,11.5rem)] font-semibold leading-[0.76] tracking-[-0.105em] text-[#f0eef2]">
            Harsh
            <br />
            <span className="relative inline-block pl-[0.16em] text-violet-300">
              Dhobi<span className="text-zinc-600">.</span>
            </span>
          </h1>

          <div className="mt-14 grid gap-8 border-t border-white/[0.1] pt-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="max-w-xl">
              <p className="text-xl font-medium leading-relaxed tracking-[-0.035em] text-zinc-100 sm:text-2xl">
                Building software that connects{" "}
                <span className="text-violet-300">ideas</span> with{" "}
                <span className="text-violet-300">real-world use.</span>
              </p>

              <p className="mt-5 max-w-lg text-sm leading-8 text-zinc-500">
                Computer Engineering graduate exploring full-stack
                development, application engineering, and thoughtful
                digital experiences.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="#work"
                className="group inline-flex w-fit items-center gap-3 border-b border-violet-300/50 pb-3 text-xs font-semibold uppercase tracking-[0.13em] text-zinc-200 transition-colors hover:text-violet-300"
              >
                Explore selected work
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="/resume.pdf"
                download="Harsh-Dhobi-CV.pdf"
                className="inline-flex items-center gap-2 border-b border-violet-300/50 pb-3 text-xs font-semibold uppercase tracking-[0.13em] text-violet-300 transition-colors hover:text-white"
              >
                <Download size={14} />
                Download CV
              </a>
            </div>
          </div>
        </div>

        <aside className="relative flex flex-col justify-between gap-10 border-l border-white/[0.1] pl-7 lg:min-h-[450px]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
              01 / Profile
            </p>

            <div className="group relative mt-7 aspect-[4/5] w-36 overflow-hidden border border-violet-300/30 bg-[#17131f]">
              <Image
                src="/profile.jpg"
                alt="Portrait of Harsh Dhobi"
                fill
                priority
                sizes="144px"
                className="object-cover object-center transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>

            <p className="mt-5 text-sm font-medium text-white">
              {siteConfig.title}
            </p>
            <p className="mt-2 text-xs leading-6 text-zinc-500">
              Interested in engineering useful, maintainable, and accessible
              software.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
              02 / Location
            </p>
            <p className="mt-4 text-sm text-zinc-200">
              {siteConfig.location}
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
              03 / Education
            </p>
            <p className="mt-4 text-sm text-zinc-200">
              Computer Engineering
            </p>
            <p className="mt-1 text-xs text-zinc-500">CHARUSAT UNIVERSITY</p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-xs text-violet-300 transition-colors hover:text-white"
            >
              <Code2 size={15} />
              GitHub profile
              <ArrowUpRight size={13} />
            </a>

            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Harsh Dhobi on LinkedIn"
              className="inline-flex w-fit items-center gap-2 text-xs text-violet-300 transition-colors hover:text-white"
            >
              <LinkedInIcon size={15} />
              LinkedIn profile
              <ArrowUpRight size={13} />
            </a>
          </div>
        </aside>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="portfolio-container flex flex-wrap items-center justify-between gap-4 py-4">
          <span className="text-[9px] uppercase tracking-[0.2em] text-zinc-600">
            Software / Engineering / Development
          </span>

          <Link
            href="#about"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-zinc-500 transition-colors hover:text-violet-300"
          >
            Scroll to discover
            <ArrowDownRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section id="about" className="section-spacing scroll-mt-24">
      <div className="portfolio-container">
        <Eyebrow number="01">A little about me</Eyebrow>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <h2 className="max-w-md text-4xl font-medium leading-[1.08] tracking-[-0.065em] text-[#f0eef2] sm:text-5xl md:text-6xl">
            Curious by nature.
            <span className="text-violet-300"> Driven by building.</span>
          </h2>

          <div className="lg:pt-2">
            <p className="text-lg leading-9 tracking-[-0.025em] text-zinc-200">
              I&apos;m a Computer Engineering graduate from CHARUSAT with
              an interest in building practical software products and
              understanding how technology solves problems.
            </p>

            <p className="mt-7 text-sm leading-8 text-zinc-500">
              My development work covers full-stack web applications,
              database-driven systems, and data-oriented projects. I enjoy
              working across the development process — from understanding
              requirements and structuring an application to implementing
              features and refining the user experience.
            </p>

            <p className="mt-5 text-sm leading-8 text-zinc-500">
              I value clear thinking, maintainable code, and products that
              make sense to the people who use them.
            </p>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 border-b border-violet-300/40 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-300 transition-colors hover:text-white"
            >
              More about my background
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section
      id="work"
      className="section-spacing scroll-mt-24 border-y border-white/[0.08] bg-[#101014]"
    >
      <div className="portfolio-container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow number="02">Selected projects</Eyebrow>
            <h2 className="mt-8 max-w-2xl text-4xl font-medium leading-[1.08] tracking-[-0.065em] text-white sm:text-5xl md:text-6xl">
              Work shaped by{" "}
              <span className="text-violet-300">curiosity.</span>
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 border-b border-white/20 pb-2 text-xs uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-violet-300 hover:text-violet-300"
          >
            All projects <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {featuredProjects.map((project, index) => {
            const preview = project.screenshots?.[0];

            return (
              <article key={project.slug} className="group min-w-0">
                <Link
                  href={`/projects/${project.slug}`}
                  className="block overflow-hidden border border-white/[0.08] bg-[#15141a] transition-colors group-hover:border-violet-300/30"
                  aria-label={`View ${project.title}`}
                >
                  <div className="relative aspect-video overflow-hidden bg-[#111116]">
                    {preview ? (
                      <Image
                        src={preview.src}
                        alt={preview.alt || `${project.title} project screenshot`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-2 transition-transform duration-700 group-hover:scale-[1.025] sm:p-3"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="text-sm text-zinc-500">
                          Project preview unavailable
                        </span>
                      </div>
                    )}

                    <span className="absolute bottom-4 right-4 bg-[#09090d]/80 px-3 py-1.5 font-mono text-[9px] tracking-[0.15em] text-zinc-300 backdrop-blur">
                      {String(index + 1).padStart(2, "0")} / PROJECT
                    </span>
                  </div>
                </Link>

                <div className="flex items-start justify-between gap-5 pt-6">
                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.18em] text-violet-300">
                      {project.category}
                    </p>

                    <h3 className="mt-3 text-2xl font-medium tracking-[-0.045em] text-white transition-colors group-hover:text-violet-200">
                      {project.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-7 text-zinc-500">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="border border-white/10 px-2.5 py-1.5 text-[9px] text-zinc-400"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.title}`}
                    className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 text-zinc-400 transition-all group-hover:border-violet-300/50 group-hover:bg-violet-300 group-hover:text-black"
                  >
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section id="toolkit" className="section-spacing scroll-mt-24">
      <div className="portfolio-container">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <Eyebrow number="03">Technical toolkit</Eyebrow>

            <h2 className="mt-8 text-4xl font-medium leading-[1.08] tracking-[-0.065em] text-white sm:text-5xl">
              Technology is the{" "}
              <span className="text-violet-300">medium.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-8 text-zinc-500">
              A practical set of programming languages, frameworks,
              databases, and tools used throughout my application
              development and project work.
            </p>

            <div className="mt-10 border-l border-violet-300/30 pl-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
                Areas of focus
              </p>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                Programming, interfaces, application logic, data management,
                and development workflows.
              </p>
            </div>

            <Link
              href="/skills"
              className="mt-9 inline-flex items-center gap-2 border-b border-violet-300/40 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-300 transition-colors hover:text-white"
            >
              Explore all skills
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <article
                  key={skill.number}
                  className="group relative overflow-hidden border border-white/[0.09] bg-[#101014] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/35 hover:bg-[#15121b] sm:p-6"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-400/[0.04] blur-2xl transition-colors duration-500 group-hover:bg-violet-400/[0.10]" />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.15em] text-violet-300/70">
                        {skill.number}
                      </span>

                      <Icon
                        size={18}
                        strokeWidth={1.5}
                        className="text-zinc-500 transition-colors group-hover:text-violet-300"
                      />
                    </div>

                    <h3 className="mt-7 text-xl font-medium tracking-[-0.04em] text-white">
                      {skill.title}
                    </h3>

                    <p className="mt-1 text-[11px] text-zinc-600">
                      {skill.subtitle}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-2">
                      {skill.technologies.map((technology) => (
                        <div
                          key={technology}
                          className="flex min-h-[48px] items-center gap-2.5 border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 transition-all duration-300 hover:border-violet-300/30 hover:bg-violet-300/[0.06]"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-violet-300/15 bg-violet-300/[0.06] font-mono text-[9px] font-semibold text-violet-200">
                            {technologyMarks[technology] ?? technology.slice(0, 2)}
                          </span>

                          <span className="text-[10px] leading-tight text-zinc-400">
                            {technology}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
          <p className="text-[10px] uppercase tracking-[0.15em] text-zinc-600">
            Technologies used across projects and development work
          </p>

          <span className="font-mono text-[10px] text-zinc-600">
            {technologyCount} TECHNOLOGIES
          </span>
        </div>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section
      id="background"
      className="section-spacing scroll-mt-24 border-y border-white/[0.08] bg-[#101014]"
    >
      <div className="portfolio-container">
        <Eyebrow number="04">Background</Eyebrow>

        <div className="mt-8 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.065em] text-white sm:text-5xl">
              The foundation behind the work.
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-8 text-zinc-500">
              Academic learning and practical experience have shaped my
              approach to software development.
            </p>

            <Link
              href="/experience"
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-300 transition-colors hover:text-white"
            >
              Full experience <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="relative space-y-12 border-l border-violet-300/25 pl-7 sm:pl-10">
            <div>
              <div className="mb-6 flex items-center gap-2">
                <GraduationCap size={16} className="text-violet-300" />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
                  Education
                </p>
              </div>

              {education.map((item) => (
                <article
                  key={item.institution}
                  className="relative mb-7 last:mb-0"
                >
                  <span className="absolute -left-[32px] top-1 h-2.5 w-2.5 rounded-full bg-violet-300 ring-4 ring-[#101014] sm:-left-[45px]" />

                  <h3 className="text-2xl font-medium tracking-[-0.04em] text-white">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-400">
                    {item.field} · {item.institution}
                  </p>

                  <p className="mt-2 text-xs text-zinc-600">
                    {item.period}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3 text-xs text-zinc-400">
                    <span className="border border-white/10 px-3 py-2">
                      {item.score}
                    </span>

                    <span className="border border-white/10 px-3 py-2">
                      {item.percentage}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div>
              <div className="mb-6 flex items-center gap-2">
                <BriefcaseBusiness size={15} className="text-violet-300" />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
                  Professional experience
                </p>
              </div>

              {experience.map((item) => (
                <article
                  key={`${item.company}-${item.role}`}
                  className="relative mb-9 last:mb-0"
                >
                  <span className="absolute -left-[32px] top-1 h-2.5 w-2.5 rounded-full bg-violet-300 ring-4 ring-[#101014] sm:-left-[45px]" />

                  <p className="text-xs text-zinc-600">
                    {item.period}
                  </p>

                  <h3 className="mt-3 text-xl font-medium tracking-[-0.04em] text-white">
                    {item.company}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-400">
                    {item.role}
                  </p>

                  <p className="mt-4 max-w-lg text-sm leading-8 text-zinc-500">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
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
      className="section-spacing scroll-mt-24 border-y border-white/[0.08] bg-[#09090d]"
    >
      <div className="portfolio-container">
        {/* Section heading */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow number="05">Credentials & learning</Eyebrow>

            <h2 className="mt-8 max-w-2xl text-4xl font-medium leading-[1.08] tracking-[-0.065em] text-white sm:text-5xl md:text-6xl">
              Knowledge put into{" "}
              <span className="text-violet-300">practice.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-zinc-500">
              Selected coursework and credentials reflecting my continued
              learning in programming, software development, and backend
              technologies.
            </p>
          </div>

          <div className="flex items-center gap-3 border border-white/[0.09] bg-white/[0.02] px-4 py-3">
            <span className="font-mono text-2xl text-violet-300">02</span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
                Course certificates
              </p>
              <p className="mt-1 text-[10px] text-zinc-600">
                Completed learning
              </p>
            </div>
          </div>
        </div>

        {/* Certificate cards */}
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {certifications.map((certificate) => (
            <article
              key={certificate.number}
              className="group relative flex min-w-0 flex-col overflow-hidden border border-white/[0.09] bg-[#101014] transition-all duration-500 hover:-translate-y-1 hover:border-violet-300/35"
            >
              <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-violet-500/[0.055] blur-[85px] transition-all duration-500 group-hover:bg-violet-500/[0.11]" />

              <div className="relative flex flex-1 flex-col p-6 sm:p-8">
                {/* Issuer identity */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-violet-300/25 bg-violet-300/[0.07] font-mono text-sm font-semibold tracking-wider text-violet-200">
                      {certificate.initials}
                    </div>

                    <div className="min-w-0">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                        Authorized by
                      </p>
                      <h3 className="mt-1 text-sm font-semibold text-zinc-100">
                        {certificate.issuer}
                      </h3>
                      <p className="mt-1 text-[11px] text-zinc-500">
                        Offered through {certificate.platform}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-zinc-600">
                    {certificate.number} / 02
                  </span>
                </div>

                <div className="my-8 h-px bg-white/[0.08]" />

                {/* Certificate details */}
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                      {certificate.category}
                    </p>
                  </div>

                  <h3 className="mt-5 max-w-lg text-2xl font-medium leading-[1.3] tracking-[-0.045em] text-white transition-colors duration-300 group-hover:text-violet-200 sm:text-[27px]">
                    {certificate.title}
                  </h3>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <CalendarDays
                        size={14}
                        strokeWidth={1.5}
                        className="text-violet-300"
                      />
                      <span>Completed {certificate.date}</span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mt-7">
                    <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.16em] text-zinc-600">
                      Areas covered
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {certificate.focus.map((item) => (
                        <span
                          key={item}
                          className="border border-white/[0.09] bg-white/[0.025] px-3 py-2 text-[10px] text-zinc-400 transition-colors group-hover:border-violet-300/20"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Credential reference */}
                <div className="mt-9 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                        Credential ID
                      </p>
                      <p className="mt-2 break-all font-mono text-[10px] tracking-[0.06em] text-zinc-400">
                        {certificate.credentialId}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 text-[9px] uppercase tracking-[0.12em] text-emerald-300/80">
                      <ShieldCheck size={13} />
                      Verification available
                    </div>
                  </div>

                  {/* Verification action */}
                  <a
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${certificate.title} on Coursera`}
                    className="mt-7 flex w-full items-center justify-between border border-violet-300/30 bg-violet-300/[0.06] px-5 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-violet-200 transition-all duration-300 hover:border-violet-300 hover:bg-violet-300 hover:text-[#100d16]"
                  >
                    <span className="flex items-center gap-3">
                      <ShieldCheck size={15} />
                      Verify credential
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Supporting note */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-[10px] leading-6 text-zinc-600">
            These are online non-credit course certificates. Credential
            verification is available through the respective Coursera links.
          </p>

          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-700">
            Continuous learning / 2023–2024
          </span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-spacing scroll-mt-24">
      <div className="portfolio-container">
        <div className="relative overflow-hidden border border-white/10 bg-[#14121a] px-7 py-16 sm:px-12 sm:py-24">
          <div className="pointer-events-none absolute -right-20 -top-40 h-[500px] w-[500px] rounded-full border border-violet-300/[0.09]" />
          <div className="pointer-events-none absolute -right-5 -top-24 h-[350px] w-[350px] rounded-full bg-violet-500/[0.08] blur-[100px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <Eyebrow number="06">Get in touch</Eyebrow>

              <h2 className="mt-10 text-5xl font-medium leading-[0.98] tracking-[-0.075em] text-white sm:text-6xl md:text-8xl">
                Good work
                <br />
                starts with a{" "}
                <span className="text-violet-300">conversation.</span>
              </h2>

              <p className="mt-8 max-w-lg text-sm leading-8 text-zinc-400">
                Interested in connecting about software development,
                collaboration, or professional opportunities? I&apos;d be
                glad to hear from you.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex h-14 w-fit items-center gap-4 bg-violet-300 px-7 text-sm font-semibold text-[#17131f] transition-colors hover:bg-violet-200"
            >
              Start a conversation
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090c]">
      <div className="portfolio-container flex flex-col justify-between gap-5 py-8 sm:flex-row sm:items-center">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-white"
        >
          HD<span className="text-violet-300">.</span>
          <span className="ml-3 font-normal text-zinc-600">
            Harsh Dhobi
          </span>
        </Link>

        <p className="text-[10px] uppercase tracking-[0.13em] text-zinc-600">
          © 2026 / All rights reserved
        </p>

        <div className="flex items-center gap-5">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 transition-colors hover:text-violet-300"
          >
            GitHub
          </a>

          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-violet-300"
          >
            <LinkedInIcon size={13} />
            LinkedIn
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-violet-300"
          >
            Contact <ArrowRight size={12} />
          </Link>

          <Link
            href="#home"
            aria-label="Back to top"
            className="text-zinc-500 transition-colors hover:text-violet-300"
          >
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <main className="flex-1 overflow-hidden">
        <Hero />
        <Introduction />
        <Work />
        <Toolkit />
        <Background />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  );
}