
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
  Workflow,
  Wrench,
  BrainCircuit,
  ChartNoAxesCombined,
  Users,
  Target,
} from "lucide-react";

import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import ProjectGallery from "@/components/project-gallery";

import {
  Reveal,
  StaggerChildren,
  StaggerItem,
} from "@/components/reveal";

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

function getTechnicalIcon(title: string) {
  const normalizedTitle = title.toLowerCase();

  if (
    normalizedTitle.includes("data") ||
    normalizedTitle.includes("database") ||
    normalizedTitle.includes("storage")
  ) {
    return Database;
  }

  if (
    normalizedTitle.includes("feature") ||
    normalizedTitle.includes("architecture") ||
    normalizedTitle.includes("integration") ||
    normalizedTitle.includes("cloud")
  ) {
    return Layers3;
  }

  if (
    normalizedTitle.includes("machine learning") ||
    normalizedTitle.includes("prediction") ||
    normalizedTitle.includes("authentication") ||
    normalizedTitle.includes("security") ||
    normalizedTitle.includes("protection")
  ) {
    return BrainCircuit;
  }

  if (
    normalizedTitle.includes("analytics") ||
    normalizedTitle.includes("visualization") ||
    normalizedTitle.includes("recording") ||
    normalizedTitle.includes("report") ||
    normalizedTitle.includes("subscription")
  ) {
    return ChartNoAxesCombined;
  }

  if (
    normalizedTitle.includes("workflow") ||
    normalizedTitle.includes("process") ||
    normalizedTitle.includes("communication") ||
    normalizedTitle.includes("collaboration") ||
    normalizedTitle.includes("invitation")
  ) {
    return Workflow;
  }

  return Code2;
}

function SectionLabel({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-violet-300">
      <span className="font-mono text-zinc-600">{number}</span>
      <span className="h-px w-7 bg-violet-400/60" />
      {label}
    </p>
  );
}

export default function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#09090d]">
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

  // ==========================================================
  // PROJECT IDENTIFICATION
  // ==========================================================

  const isHotelLux = project.slug === "hotellux";
  const isCallBridge = project.slug === "callbridge";
  const isEcoSage = project.slug === "ecosage";

  const isInsightCore =
    project.slug === "enterprise-predictive-analytics";

  const isOptiPixel = project.slug === "optipixel";

  const caseStudy = project.caseStudy;
  const hasDetailedCaseStudy = Boolean(caseStudy);

  // ==========================================================
  // PROJECT-SPECIFIC CONTENT
  // ==========================================================

  const applicationType = isHotelLux
    ? "Full-Stack Hotel Management Application"
    : isCallBridge
      ? "Video Conferencing Web Application"
      : isEcoSage
        ? "Sustainable E-commerce Web Application"
        : isInsightCore
          ? "Enterprise Data Analytics & Decision Support Platform"
          : isOptiPixel
            ? "Cloud-Based Image Management & Creative Workspace Platform"
            : "Web Application";

  const projectType = isInsightCore
    ? "Data Analytics & Machine Learning"
    : isCallBridge
      ? "Full-Stack Video Conferencing"
      : isEcoSage
        ? "Full-Stack E-commerce"
        : isHotelLux
          ? "Full-Stack Hotel Management"
          : isOptiPixel
            ? "Full-Stack SaaS Platform"
            : "Portfolio Project";

  const overviewHeading = isHotelLux
    ? "Building a connected hotel management experience."
    : isCallBridge
      ? "Building a modern video communication experience."
      : isEcoSage
        ? "Building a smarter sustainable shopping experience."
        : isInsightCore
          ? "Turning complex e-commerce data into business intelligence."
          : isOptiPixel
            ? "Building a secure space for everything visual."
            : "Building a meaningful digital experience.";

  const solutionTags = isHotelLux
    ? [
        "Customer Experience",
        "Administrative Workflows",
        "Centralized Database",
      ]
    : isCallBridge
      ? [
          "Real-Time Communication",
          "Meeting Management",
          "Authentication & Security",
        ]
      : isEcoSage
        ? [
            "Sustainable Product Discovery",
            "Environmental Awareness",
            "Location-Based Experiences",
          ]
        : isInsightCore
          ? [
              "Customer Intelligence",
              "Predictive Analytics",
              "Business Decision Support",
            ]
          : isOptiPixel
            ? [
                "Cloud Image Management",
                "Secure Workspaces",
                "Team Collaboration",
                "Subscription Management",
              ]
            : [];

  const featureHeading = isHotelLux
    ? "More than a booking application."
    : isCallBridge
      ? "Everything needed for a connected meeting experience."
      : isEcoSage
        ? "Making sustainable living more accessible."
        : isInsightCore
          ? "One platform. Multiple layers of business intelligence."
          : isOptiPixel
            ? "Everything needed to manage visual projects."
            : "Core application features.";

  const featureDescription = isHotelLux
    ? "HotelLux brings customer reservations and internal hotel operations into one application."
    : isCallBridge
      ? "CallBridge combines authentication, meeting creation, real-time communication, and recording management in one application."
      : isEcoSage
        ? "EcoSage brings sustainable product discovery, environmental assistance, location-based experiences, and eco-friendly reminders into one platform."
        : isInsightCore
          ? "InsightCore brings customer segmentation, revenue intelligence, delivery-risk prediction, customer retention analysis, and explainable machine learning into one interactive analytics platform."
          : isOptiPixel
            ? "OptiPixel combines image uploads, cloud storage, workspace organization, access protection, team invitations, and subscription-based storage into one platform."
            : "Explore the main capabilities of this project.";

  const engineeringDescription = isHotelLux
    ? "Beyond the interface, the application includes backend logic for reservation handling, database operations, and access control."
    : isCallBridge
      ? "The application connects authentication, Stream Video infrastructure, meeting lifecycle management, and recording workflows through a structured Next.js architecture."
      : isEcoSage
        ? "The application combines a modern Next.js frontend with database-driven functionality, authentication, external location services, and email-based reminder workflows."
        : isInsightCore
          ? "The engineering workflow combines structured data loading, customer-level feature engineering, machine-learning pipelines, business-rule classification, and interactive visualization. The platform uses Python-based analytical components to convert raw records into interpretable business information."
          : isOptiPixel
            ? "OptiPixel follows a full-stack architecture connecting a React frontend with an Express and Node.js backend. MongoDB manages application data, AWS S3 stores uploaded images, Sharp supports image processing, and Razorpay handles subscription payments. Authentication, workspace permissions, and email invitations connect the platform's major workflows."
            : "The application uses a structured technical implementation to support its main features.";

  // ==========================================================
  // PLATFORM ARCHITECTURE DATA
  // ==========================================================

  const architectureSteps = isOptiPixel
    ? [
        {
          number: "01",
          title: "React Frontend",
          description:
            "Provides the interface for authentication, image uploads, dashboards, and workspace management.",
          icon: Monitor,
        },
        {
          number: "02",
          title: "Express API",
          description:
            "Handles application routes, authentication, workspace permissions, and business logic.",
          icon: Workflow,
        },
        {
          number: "03",
          title: "MongoDB Database",
          description:
            "Stores user accounts, workspace information, image metadata, and subscription records.",
          icon: Database,
        },
        {
          number: "04",
          title: "Cloud Services",
          description:
            "Connects AWS S3, Sharp image processing, Razorpay subscriptions, and email services.",
          icon: Layers3,
        },
      ]
    : [
        {
          number: "01",
          title: "Data Loading",
          description:
            "Load and validate related Olist CSV datasets.",
          icon: Database,
        },
        {
          number: "02",
          title: "Feature Engineering",
          description:
            "Prepare customer-level RFM and lifecycle features.",
          icon: Layers3,
        },
        {
          number: "03",
          title: "Analytics & Prediction",
          description:
            "Apply segmentation logic and predictive workflows.",
          icon: BrainCircuit,
        },
        {
          number: "04",
          title: "Decision Support",
          description:
            "Present customer insights and operational analysis.",
          icon: ChartNoAxesCombined,
        },
      ];

  // ==========================================================
  // SECTION NUMBERING
  // ==========================================================

  const architectureEnabled = isInsightCore || isOptiPixel;

  const featureSectionNumber = architectureEnabled ? "05" : "04";
  const intelligenceSectionNumber = "06";
  const engineeringSectionNumber = architectureEnabled ? "07" : "06";
  const challengeSectionNumber = architectureEnabled ? "08" : "07";
  const technologySectionNumber = hasDetailedCaseStudy ? "09" : "02";

  return (
    <main className="min-h-screen overflow-hidden bg-[#09090d] text-white">

      {/* ================================================== */}
      {/* PROJECT INTRODUCTION */}
      {/* ================================================== */}

      <section className="relative border-b border-white/[0.07]">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-violet-600/[0.10] blur-[150px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-0 h-[350px] w-[350px] rounded-full bg-purple-600/[0.06] blur-[130px]"
        />

        <div className="portfolio-container relative pb-20 pt-24 md:pb-28 md:pt-36">

          <Reveal>
            <Link
              href="/projects"
              className="group mb-14 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.17em] text-zinc-500 transition-colors hover:text-violet-300"
            >
              <ArrowDown
                size={14}
                className="rotate-90 transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to projects
            </Link>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-[1fr_230px] lg:items-end">

            <div className="max-w-4xl">

              <Reveal delay={0.08}>
                <div className="mb-8 flex items-center gap-3">
                  <Layers3 size={15} className="text-violet-300" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-300">
                    Project / {project.category}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <h1 className="text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.08em]">
                  {project.title}
                  <span className="text-violet-400">.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.22}>
                <p className="mt-9 max-w-3xl text-base leading-8 text-zinc-400 md:text-xl md:leading-9">
                  {project.description}
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-12 flex flex-wrap gap-3">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 border border-white/15 bg-white px-5 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:border-violet-300 hover:bg-violet-300"
                    >
                      <Code2 size={17} />
                      View Source Code

                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </a>
                  )}

                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 border border-white/15 px-5 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:border-violet-400/50 hover:bg-violet-400/[0.07]"
                    >
                      <Monitor size={17} />
                      Live Demo

                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </a>
                  )}

                </div>
              </Reveal>

            </div>

            {/* PROJECT DETAILS */}

            <Reveal direction="right" delay={0.2}>
              <div className="grid grid-cols-2 gap-x-7 gap-y-7 border-t border-white/10 pt-7 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                    Category
                  </p>

                  <p className="mt-3 text-sm font-medium text-white">
                    {project.category}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                    Year
                  </p>

                  <p className="mt-3 text-sm font-medium text-white">
                    {project.year}
                  </p>
                </div>

                <div className="col-span-2 border-t border-white/[0.08] pt-5 lg:col-span-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                    Project Type
                  </p>

                  <p className="mt-3 text-sm font-medium leading-6 text-white">
                    {projectType}
                  </p>
                </div>

              </div>
            </Reveal>

          </div>

          {hasDetailedCaseStudy && (
            <Reveal delay={0.38}>
              <a
                href="#case-study"
                className="mt-20 inline-flex items-center gap-3 border-t border-white/[0.08] pt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 transition-colors hover:text-violet-300"
              >
                <span className="h-px w-8 bg-violet-400/60" />
                Explore the case study
                <ArrowDown size={14} />
              </a>
            </Reveal>
          )}

        </div>
      </section>

      {/* ================================================== */}
      {/* PROJECT SCREENSHOT GALLERY */}
      {/* ================================================== */}

      <section className="border-b border-white/[0.07] py-16 md:py-24">
        <div className="portfolio-container">

          <Reveal>
            <div className="mb-8 flex items-center justify-between gap-4">

              <div>
                <SectionLabel number="00" label="Visual showcase" />

                <h2 className="mt-5 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Inside the project.
                </h2>
              </div>

              <span className="hidden text-[10px] uppercase tracking-[0.18em] text-zinc-600 sm:block">
                Screenshots / Interface
              </span>

            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="overflow-hidden border border-white/[0.08] bg-[#101014] p-2 sm:p-3">
              <ProjectGallery
                screenshots={project.screenshots}
                projectTitle={project.title}
              />
            </div>
          </Reveal>

        </div>
      </section>

      {/* ================================================== */}
      {/* DETAILED CASE STUDY */}
      {/* ================================================== */}

      {hasDetailedCaseStudy && caseStudy ? (
        <>

          {/* PROJECT OVERVIEW */}

          <section
            id="case-study"
            className="border-b border-white/[0.07] py-20 md:py-28"
          >
            <div className="portfolio-container">

              <div className="grid gap-12 md:grid-cols-[0.8fr_1.5fr]">

                <Reveal>
                  <div>
                    <SectionLabel number="01" label="Project Overview" />

                    <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.055em] text-white md:text-4xl">
                      {overviewHeading}
                    </h2>
                  </div>
                </Reveal>

                <Reveal direction="right" delay={0.12}>
                  <div>

                    <p className="text-base leading-8 text-zinc-400 md:text-lg">
                      {project.overview}
                    </p>

                    <div className="mt-10 grid gap-4 sm:grid-cols-2">

                      <div className="group border border-white/[0.09] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-violet-400/30">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                          My Role
                        </p>

                        <p className="mt-4 text-lg font-semibold text-white">
                          {caseStudy.role}
                        </p>
                      </div>

                      <div className="group border border-white/[0.09] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-violet-400/30">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                          Application Type
                        </p>

                        <p className="mt-4 text-lg font-semibold leading-7 text-white">
                          {applicationType}
                        </p>
                      </div>

                    </div>

                    {isInsightCore && (
                      <div className="mt-5 border border-violet-400/15 bg-violet-400/[0.035] p-6">

                        <div className="flex items-center gap-3">
                          <Database
                            size={19}
                            className="text-violet-300"
                          />

                          <p className="text-sm font-semibold text-white">
                            Dataset
                          </p>
                        </div>

                        <p className="mt-4 text-sm leading-7 text-zinc-400">
                          Olist Brazilian E-commerce Dataset — a collection
                          of related order, customer, payment, review,
                          product, seller, and order-item records used for
                          analytical and machine-learning workflows.
                        </p>

                      </div>
                    )}

                    {isOptiPixel && (
                      <div className="mt-5 border border-violet-400/15 bg-violet-400/[0.035] p-6">

                        <div className="flex items-center gap-3">
                          <Layers3
                            size={19}
                            className="text-violet-300"
                          />

                          <p className="text-sm font-semibold text-white">
                            Product Focus
                          </p>
                        </div>

                        <p className="mt-4 text-sm leading-7 text-zinc-400">
                          A cloud-based workspace for storing, organizing,
                          protecting, and sharing visual assets with
                          flexible storage plans and collaborative access.
                        </p>

                      </div>
                    )}

                  </div>
                </Reveal>

              </div>
            </div>
          </section>

          {/* THE CHALLENGE */}

          <section className="border-b border-white/[0.07] py-20 md:py-28">
            <div className="portfolio-container">

              <Reveal>
                <div className="mb-12 max-w-2xl">

                  <SectionLabel number="02" label="The Challenge" />

                  <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.055em] text-white md:text-4xl">
                    Understanding the problem before building the solution.
                  </h2>

                </div>
              </Reveal>

              <StaggerChildren
                className="grid gap-5 md:grid-cols-2"
                stagger={0.15}
              >

                <StaggerItem>
                  <article className="group h-full border border-white/[0.09] bg-white/[0.02] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/30 md:p-10">

                    <div className="flex h-12 w-12 items-center justify-center border border-violet-400/20 bg-violet-400/[0.07] text-violet-300 transition-colors group-hover:bg-violet-400/15">
                      <Workflow size={21} />
                    </div>

                    <h3 className="mt-8 text-xl font-semibold text-white">
                      The Problem
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-zinc-400 md:text-base">
                      {caseStudy.problem}
                    </p>

                  </article>
                </StaggerItem>

                <StaggerItem>
                  <article className="group h-full border border-white/[0.09] bg-white/[0.02] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/30 md:p-10">

                    <div className="flex h-12 w-12 items-center justify-center border border-violet-400/20 bg-violet-400/[0.07] text-violet-300 transition-colors group-hover:bg-violet-400/15">
                      <CheckCircle2 size={21} />
                    </div>

                    <h3 className="mt-8 text-xl font-semibold text-white">
                      The Objective
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-zinc-400 md:text-base">
                      {caseStudy.objective}
                    </p>

                  </article>
                </StaggerItem>

              </StaggerChildren>

            </div>
          </section>

          {/* THE SOLUTION */}

          <section className="border-b border-white/[0.07] py-20 md:py-28">
            <div className="portfolio-container grid gap-10 md:grid-cols-[0.8fr_1.5fr]">

              <Reveal>
                <div>

                  <SectionLabel number="03" label="The Solution" />

                  <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.055em] text-white md:text-4xl">
                    How I approached it.
                  </h2>

                </div>
              </Reveal>

              <Reveal direction="right" delay={0.12}>
                <div>

                  <p className="text-base leading-8 text-zinc-400 md:text-lg">
                    {caseStudy.solution}
                  </p>

                  {solutionTags.length > 0 && (
                    <div className="mt-9 flex flex-wrap gap-3">
                      {solutionTags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-violet-400/20 bg-violet-400/[0.05] px-4 py-3 text-xs font-medium text-violet-200 transition-colors hover:border-violet-300/50 hover:bg-violet-400/[0.10]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                </div>
              </Reveal>

            </div>
          </section>

          {/* PLATFORM ARCHITECTURE */}

          {architectureEnabled && (
            <section className="border-b border-white/[0.07] py-20 md:py-28">
              <div className="portfolio-container">

                <Reveal>
                  <div className="mb-12 max-w-2xl">

                    <SectionLabel
                      number="04"
                      label="Platform Architecture"
                    />

                    <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.055em] text-white md:text-4xl">
                      {isOptiPixel
                        ? "From image uploads to collaborative workspaces."
                        : "From raw data to actionable intelligence."}
                    </h2>

                    <p className="mt-5 text-base leading-8 text-zinc-400">
                      {isOptiPixel
                        ? "OptiPixel connects its frontend, backend, database, cloud storage, and external services to create a unified image management experience."
                        : "InsightCore organizes its analytical workflow into connected stages, from loading source datasets to presenting customer and operational insights."}
                    </p>

                  </div>
                </Reveal>

                <StaggerChildren
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                  stagger={0.12}
                >
                  {architectureSteps.map((step) => {
                    const Icon = step.icon;

                    return (
                      <StaggerItem key={step.number}>
                        <article className="group h-full border border-white/[0.09] bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/35">

                          <div className="flex items-center justify-between">

                            <span className="font-mono text-sm text-violet-300">
                              {step.number}
                            </span>

                            <Icon
                              size={20}
                              className="text-zinc-500 transition-colors group-hover:text-violet-300"
                            />

                          </div>

                          <h3 className="mt-9 text-lg font-semibold text-white">
                            {step.title}
                          </h3>

                          <p className="mt-3 text-sm leading-7 text-zinc-400">
                            {step.description}
                          </p>

                        </article>
                      </StaggerItem>
                    );
                  })}
                </StaggerChildren>

                {isOptiPixel && (
                  <Reveal delay={0.2}>
                    <div className="mt-8 border border-white/[0.09] bg-white/[0.02] p-6 md:p-8">

                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-300">
                        Connected services
                      </p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        {[
                          "AWS S3",
                          "Sharp",
                          "JWT",
                          "Google OAuth",
                          "Razorpay",
                          "Nodemailer",
                          "Vercel",
                        ].map((service) => (
                          <span
                            key={service}
                            className="border border-white/[0.09] bg-white/[0.025] px-4 py-2.5 text-xs text-zinc-300"
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                    </div>
                  </Reveal>
                )}

              </div>
            </section>
          )}

          {/* CORE FEATURES */}

          <section className="border-b border-white/[0.07] py-20 md:py-28">
            <div className="portfolio-container">

              <Reveal>
                <div className="mb-12 max-w-2xl">

                  <SectionLabel
                    number={featureSectionNumber}
                    label="Core Features"
                  />

                  <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.055em] text-white md:text-4xl">
                    {featureHeading}
                  </h2>

                  <p className="mt-5 text-base leading-8 text-zinc-400">
                    {featureDescription}
                  </p>

                </div>
              </Reveal>

              <StaggerChildren
                className="grid gap-4 md:grid-cols-2"
                stagger={0.12}
              >
                {caseStudy.features.map((feature, index) => (
                  <StaggerItem key={feature.title}>
                    <article className="group h-full border border-white/[0.09] bg-white/[0.02] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/35 md:p-9">

                      <div className="flex items-center justify-between">

                        <span className="font-mono text-sm text-violet-300">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <ArrowUpRight
                          size={18}
                          className="text-zinc-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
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
                  </StaggerItem>
                ))}
              </StaggerChildren>

            </div>
          </section>

          {/* INSIGHTCORE CUSTOMER INTELLIGENCE */}

          {isInsightCore && (
            <section className="border-b border-white/[0.07] py-20 md:py-28">
              <div className="portfolio-container">

                <div className="grid gap-12 md:grid-cols-[0.8fr_1.5fr]">

                  <Reveal>
                    <div>

                      <SectionLabel
                        number={intelligenceSectionNumber}
                        label="Customer Intelligence"
                      />

                      <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.055em] text-white md:text-4xl">
                        Understanding customers beyond transactions.
                      </h2>

                    </div>
                  </Reveal>

                  <div>

                    <Reveal direction="right">
                      <p className="text-base leading-8 text-zinc-400 md:text-lg">
                        InsightCore uses customer-level purchase history
                        to calculate behavioral metrics and organize
                        customers into business-oriented segments.
                        This provides a structured view of customer
                        engagement and revenue contribution.
                      </p>
                    </Reveal>

                    <StaggerChildren
                      className="mt-8 grid gap-4 sm:grid-cols-2"
                      stagger={0.1}
                    >
                      {[
                        {
                          title: "Recency",
                          description:
                            "How recently a customer made a purchase.",
                          icon: Target,
                        },
                        {
                          title: "Frequency",
                          description:
                            "How often a customer has placed orders.",
                          icon: Workflow,
                        },
                        {
                          title: "Monetary Value",
                          description:
                            "How much revenue is associated with a customer.",
                          icon: ChartNoAxesCombined,
                        },
                        {
                          title: "Customer Segments",
                          description:
                            "Business-rule categories based on customer behavior.",
                          icon: Users,
                        },
                      ].map((metric) => {
                        const Icon = metric.icon;

                        return (
                          <StaggerItem key={metric.title}>
                            <article className="group h-full border border-white/[0.09] bg-white/[0.02] p-6 transition-all duration-300 hover:border-violet-400/30">

                              <Icon
                                size={20}
                                className="text-violet-300"
                              />

                              <h3 className="mt-6 font-semibold text-white">
                                {metric.title}
                              </h3>

                              <p className="mt-3 text-sm leading-7 text-zinc-400">
                                {metric.description}
                              </p>

                            </article>
                          </StaggerItem>
                        );
                      })}
                    </StaggerChildren>

                  </div>

                </div>
              </div>
            </section>
          )}

          {/* TECHNICAL IMPLEMENTATION */}

          <section className="border-b border-white/[0.07] py-20 md:py-28">
            <div className="portfolio-container">

              <div className="mb-12 grid gap-8 md:grid-cols-[0.8fr_1.5fr]">

                <Reveal>
                  <div>

                    <SectionLabel
                      number={engineeringSectionNumber}
                      label="Engineering"
                    />

                    <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.055em] text-white">
                      Technical implementation.
                    </h2>

                  </div>
                </Reveal>

                <Reveal direction="right" delay={0.12}>
                  <p className="max-w-2xl text-base leading-8 text-zinc-400">
                    {engineeringDescription}
                  </p>
                </Reveal>

              </div>

              <StaggerChildren
                className="space-y-4"
                stagger={0.1}
              >
                {caseStudy.technicalHighlights.map((item) => {
                  const Icon = getTechnicalIcon(item.title);

                  return (
                    <StaggerItem key={item.title}>
                      <article className="group grid gap-6 border border-white/[0.09] bg-white/[0.02] p-7 transition-all duration-300 hover:border-violet-400/30 md:grid-cols-[64px_1fr_1.2fr] md:items-start md:p-8">

                        <div className="flex h-12 w-12 items-center justify-center border border-violet-400/20 bg-violet-400/[0.06] text-violet-300 transition-colors group-hover:bg-violet-400/[0.12]">
                          <Icon size={20} />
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
                    </StaggerItem>
                  );
                })}
              </StaggerChildren>

            </div>
          </section>

          {/* CHALLENGES */}

          <section className="border-b border-white/[0.07] py-20 md:py-28">
            <div className="portfolio-container">

              <Reveal>
                <div className="mb-12 max-w-2xl">

                  <SectionLabel
                    number={challengeSectionNumber}
                    label="Problem Solving"
                  />

                  <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.055em] text-white md:text-4xl">
                    Engineering decisions that matter.
                  </h2>

                </div>
              </Reveal>

              <StaggerChildren
                className="grid gap-5 md:grid-cols-2"
                stagger={0.13}
              >
                {caseStudy.challenges.map((challenge) => (
                  <StaggerItem key={challenge.title}>
                    <article className="group h-full border border-white/[0.09] bg-white/[0.02] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/30 md:p-9">

                      <div className="flex h-12 w-12 items-center justify-center border border-violet-400/20 bg-violet-400/[0.07] text-violet-300">
                        <Wrench size={20} />
                      </div>

                      <h3 className="mt-8 text-xl font-semibold text-white">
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
                  </StaggerItem>
                ))}
              </StaggerChildren>

            </div>
          </section>

        </>
      ) : (

        /* FALLBACK OVERVIEW */

        <section className="border-b border-white/[0.07] py-20 md:py-28">
          <div className="portfolio-container grid gap-12 md:grid-cols-[0.8fr_1.5fr]">

            <Reveal>
              <div>

                <SectionLabel number="01" label="Overview" />

                <h2 className="mt-7 text-3xl font-semibold tracking-tight text-white">
                  About the project
                </h2>

              </div>
            </Reveal>

            <Reveal direction="right" delay={0.12}>
              <p className="text-base leading-8 text-zinc-400 md:text-lg">
                {project.overview}
              </p>
            </Reveal>

          </div>
        </section>
      )}

      {/* ================================================== */}
      {/* TECHNOLOGIES */}
      {/* ================================================== */}

      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="portfolio-container grid gap-12 md:grid-cols-[0.8fr_1.5fr]">

          <Reveal>
            <div>

              <SectionLabel
                number={technologySectionNumber}
                label="Technology"
              />

              <h2 className="mt-7 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Built with.
              </h2>

            </div>
          </Reveal>

          <div>

            <Reveal direction="right">
              <p className="mb-7 max-w-xl text-base leading-7 text-zinc-400">
                Technologies and tools used to bring this project to life.
              </p>
            </Reveal>

            <StaggerChildren
              className="flex flex-wrap gap-3"
              stagger={0.045}
            >
              {project.technologies.map((technology) => (
                <StaggerItem key={technology}>
                  <span className="inline-flex border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-xs text-zinc-300 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.06] hover:text-white">
                    {technology}
                  </span>
                </StaggerItem>
              ))}
            </StaggerChildren>

          </div>

        </div>
      </section>

      {/* ================================================== */}
      {/* MORE PROJECTS */}
      {/* ================================================== */}

      <section className="relative overflow-hidden py-20 md:py-28">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-violet-600/[0.06] blur-[140px]"
        />

        <div className="portfolio-container relative">

          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

              <div>

                <SectionLabel number="10" label="Explore More" />

                <h2 className="mt-7 text-3xl font-semibold tracking-[-0.055em] text-white md:text-5xl">
                  Other projects.
                </h2>

              </div>

              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 border-b border-white/15 pb-2 text-sm font-medium text-zinc-400 transition-colors hover:border-violet-400 hover:text-violet-300"
              >
                View all projects

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

            </div>
          </Reveal>

          <StaggerChildren
            className="mt-12 grid gap-5 md:grid-cols-2"
            stagger={0.14}
          >
            {otherProjects.map((item) => (
              <StaggerItem key={item.slug}>
                <Link
                  href={`/projects/${item.slug}`}
                  className="group block h-full border border-white/[0.09] bg-white/[0.02] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.04] md:p-9"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                      {item.category}
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-zinc-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                    />

                  </div>

                  <h3 className="mt-9 text-2xl font-semibold tracking-[-0.045em] text-white transition-colors group-hover:text-violet-300">
                    {item.title}
                    <span className="text-violet-400">.</span>
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-400">
                    {item.description}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-xs font-medium text-zinc-500 transition-colors group-hover:text-violet-300">
                    Explore project
                    <ArrowUpRight size={14} />
                  </div>

                </Link>
              </StaggerItem>
            ))}
          </StaggerChildren>

        </div>
      </section>

    </main>
  );
}
