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
    normalizedTitle.includes("database")
  ) {
    return Database;
  }

  if (
    normalizedTitle.includes("feature") ||
    normalizedTitle.includes("architecture") ||
    normalizedTitle.includes("integration")
  ) {
    return Layers3;
  }

  if (
    normalizedTitle.includes("machine learning") ||
    normalizedTitle.includes("prediction") ||
    normalizedTitle.includes("authentication") ||
    normalizedTitle.includes("security")
  ) {
    return BrainCircuit;
  }

  if (
    normalizedTitle.includes("analytics") ||
    normalizedTitle.includes("visualization") ||
    normalizedTitle.includes("recording") ||
    normalizedTitle.includes("report")
  ) {
    return ChartNoAxesCombined;
  }

  if (
    normalizedTitle.includes("workflow") ||
    normalizedTitle.includes("process") ||
    normalizedTitle.includes("communication")
  ) {
    return Workflow;
  }

  return Code2;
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
  const isCallBridge = project.slug === "callbridge";
  const isEcoSage = project.slug === "ecosage";
  const isInsightCore =
    project.slug === "enterprise-predictive-analytics";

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
          : "Web Application";

  const projectType = isInsightCore
    ? "Data Analytics & Machine Learning"
    : isCallBridge
      ? "Full-Stack Video Conferencing"
      : isEcoSage
        ? "Full-Stack E-commerce"
        : isHotelLux
          ? "Full-Stack Hotel Management"
          : "Portfolio Project";

  const overviewHeading = isHotelLux
    ? "Building a connected hotel management experience."
    : isCallBridge
      ? "Building a modern video communication experience."
      : isEcoSage
        ? "Building a smarter sustainable shopping experience."
        : isInsightCore
          ? "Turning complex e-commerce data into business intelligence."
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
          : [];

  const featureHeading = isHotelLux
    ? "More than a booking application."
    : isCallBridge
      ? "Everything needed for a connected meeting experience."
      : isEcoSage
        ? "Making sustainable living more accessible."
        : isInsightCore
          ? "One platform. Multiple layers of business intelligence."
          : "Core application features.";

  const featureDescription = isHotelLux
    ? "HotelLux brings customer reservations and internal hotel operations into one application."
    : isCallBridge
      ? "CallBridge combines authentication, meeting creation, real-time communication, and recording management in one application."
      : isEcoSage
        ? "EcoSage brings sustainable product discovery, environmental assistance, location-based experiences, and eco-friendly reminders into one platform."
        : isInsightCore
          ? "InsightCore brings customer segmentation, revenue intelligence, delivery-risk prediction, customer retention analysis, and explainable machine learning into one interactive analytics platform."
          : "Explore the main capabilities of this project.";

  const engineeringDescription = isHotelLux
    ? "Beyond the interface, the application includes backend logic for reservation handling, database operations, and access control."
    : isCallBridge
      ? "The application connects authentication, Stream Video infrastructure, meeting lifecycle management, and recording workflows through a structured Next.js architecture."
      : isEcoSage
        ? "The application combines a modern Next.js frontend with database-driven functionality, authentication, external location services, and email-based reminder workflows."
        : isInsightCore
          ? "The engineering workflow combines structured data loading, customer-level feature engineering, machine-learning pipelines, business-rule classification, and interactive visualization. The platform uses Python-based analytical components to convert raw records into interpretable business information."
          : "The application uses a structured technical implementation to support its main features.";

  return (
    <main className="min-h-screen">
      {/* ======================================================
          PROJECT INTRODUCTION
      ====================================================== */}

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
                  {projectType}
                </p>
              </div>
            </div>

            {/* Project Links */}
            <div className="mt-9 flex flex-wrap gap-4">
              {project.github && (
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
              )}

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

            {hasDetailedCaseStudy && (
              <div className="mt-14 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-zinc-500">
                <span className="h-px w-10 bg-violet-400/60" />
                Explore the case study
                <ArrowDown size={14} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ======================================================
          PROJECT SCREENSHOT GALLERY
      ====================================================== */}

      <ProjectGallery
        screenshots={project.screenshots}
        projectTitle={project.title}
      />

      {/* ======================================================
          DETAILED CASE STUDY
      ====================================================== */}

      {hasDetailedCaseStudy && caseStudy ? (
        <>
          {/* 01 - PROJECT OVERVIEW */}

          <section
            id="case-study"
            className="border-t border-white/10 py-20 md:py-28"
          >
            <div className="portfolio-container">
              <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
                <div>
                  <p className="eyebrow">01 / Project Overview</p>

                  <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                    {overviewHeading}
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
                        {applicationType}
                      </p>
                    </div>
                  </div>

                  {isInsightCore && (
                    <div className="mt-6 rounded-xl border border-violet-400/15 bg-violet-400/[0.04] p-6">
                      <div className="flex items-center gap-3">
                        <Database
                          size={19}
                          className="text-violet-300"
                        />

                        <p className="text-sm font-medium text-white">
                          Dataset
                        </p>
                      </div>

                      <p className="mt-3 text-sm leading-7 text-zinc-400">
                        Olist Brazilian E-commerce Dataset — a collection
                        of related order, customer, payment, review,
                        product, seller, and order-item records used for
                        analytical and machine-learning workflows.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 02 - PROBLEM AND OBJECTIVE */}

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

          {/* 03 - SOLUTION */}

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
                  {solutionTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-violet-400/20 bg-violet-400/[0.06] px-4 py-3 text-sm text-violet-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* INSIGHTCORE - ANALYTICS WORKFLOW OVERVIEW */}

          {isInsightCore && (
            <section className="border-t border-white/10 py-20 md:py-24">
              <div className="portfolio-container">
                <div className="mb-12 max-w-2xl">
                  <p className="eyebrow">Platform Architecture</p>

                  <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                    From raw data to actionable intelligence.
                  </h2>

                  <p className="mt-5 text-base leading-8 text-zinc-400">
                    InsightCore organizes its analytical workflow into
                    connected stages, from loading source datasets to
                    presenting customer and operational insights.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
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
                  ].map((step) => {
                    const Icon = step.icon;

                    return (
                      <article
                        key={step.number}
                        className="rounded-2xl border border-white/10 bg-white/[0.025] p-7"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium tracking-widest text-violet-300">
                            {step.number}
                          </span>

                          <Icon
                            size={20}
                            className="text-violet-300"
                          />
                        </div>

                        <h3 className="mt-8 text-lg font-semibold text-white">
                          {step.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-zinc-400">
                          {step.description}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* 04 - KEY FEATURES */}

          <section className="border-t border-white/10 py-20 md:py-28">
            <div className="portfolio-container">
              <div className="mb-14 max-w-2xl">
                <p className="eyebrow">04 / Core Features</p>

                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  {featureHeading}
                </h2>

                <p className="mt-5 text-base leading-8 text-zinc-400">
                  {featureDescription}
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
                        {String(index + 1).padStart(2, "0")}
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

          {/* INSIGHTCORE - CUSTOMER INTELLIGENCE SPOTLIGHT */}

          {isInsightCore && (
            <section className="border-t border-white/10 py-20 md:py-28">
              <div className="portfolio-container">
                <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
                  <div>
                    <p className="eyebrow">Customer Intelligence</p>

                    <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      Understanding customers beyond transactions.
                    </h2>
                  </div>

                  <div>
                    <p className="text-base leading-8 text-zinc-400 md:text-lg">
                      InsightCore uses customer-level purchase history
                      to calculate behavioral metrics and organize
                      customers into business-oriented segments.
                      This provides a structured view of customer
                      engagement and revenue contribution.
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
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
                          <div
                            key={metric.title}
                            className="rounded-xl border border-white/10 bg-white/[0.025] p-6"
                          >
                            <Icon
                              size={19}
                              className="text-violet-300"
                            />

                            <h3 className="mt-5 font-semibold text-white">
                              {metric.title}
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-zinc-400">
                              {metric.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 05 - TECHNICAL HIGHLIGHTS */}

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
                  {engineeringDescription}
                </p>
              </div>

              <div className="space-y-4">
                {caseStudy.technicalHighlights.map((item) => {
                  const Icon = getTechnicalIcon(item.title);

                  return (
                    <article
                      key={item.title}
                      className="grid gap-6 rounded-xl border border-white/10 bg-white/[0.02] p-7 md:grid-cols-[72px_1fr_1.2fr] md:items-start md:p-8"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/[0.07] text-violet-300">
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
                  );
                })}
              </div>
            </div>
          </section>

          {/* 06 - CHALLENGES */}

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
          {/* GENERIC PROJECT OVERVIEW */}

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

      {/* ======================================================
          TECHNOLOGIES
      ====================================================== */}

      <section className="border-t border-white/10 py-20 md:py-28">
        <div className="portfolio-container grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">
              {hasDetailedCaseStudy ? "07" : "02"} / Technology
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

      {/* ======================================================
          MORE PROJECTS
      ====================================================== */}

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

      {/* ======================================================
          FOOTER
      ====================================================== */}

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