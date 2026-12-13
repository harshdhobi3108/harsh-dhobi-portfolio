
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { siteConfig } from "@/data/site";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Harsh Dhobi for software engineering opportunities, full-stack development projects, professional collaborations, and technical enquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Harsh Dhobi | Software Engineer",
    description:
      "Get in touch with Harsh Dhobi to discuss software development opportunities, collaborations, projects, and professional enquiries.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact Harsh Dhobi | Software Engineer",
    description:
      "Connect with Harsh Dhobi for software development opportunities, collaborations, and professional enquiries.",
  },
};

function LinkedInIcon({ size = 19 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

const socialLinks = [
  {
    label: "GitHub",
    description: "View my GitHub profile",
    href: siteConfig.social.github,
    icon: Code2,
  },
  {
    label: "LinkedIn",
    description: "Connect on LinkedIn",
    href: siteConfig.social.linkedin,
    icon: LinkedInIcon,
  },
].filter((link) => Boolean(link.href));

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#09090d] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/[0.12] blur-[140px]" />

        <div className="pointer-events-none absolute -bottom-48 left-[-100px] h-[420px] w-[420px] rounded-full bg-indigo-500/[0.08] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 sm:px-10 sm:pb-28 sm:pt-32 lg:px-16">
          <Link
            href="/"
            className="mb-16 inline-flex items-center gap-2 text-sm text-white/45 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090d]"
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>

          <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-violet-400" />

                <span className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">
                  Get in touch
                </span>
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Let&apos;s build
                <br />
                <span className="text-white/35">something</span>
                <br />
                meaningful.
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
                Have a project idea, professional opportunity, or something
                interesting to discuss? I&apos;d be glad to hear from you.
              </p>
            </div>

            <div className="relative border-l border-white/10 pl-7 lg:ml-auto lg:w-full lg:max-w-sm">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/35">
                Start a conversation
              </span>

              <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/[0.08] text-violet-300">
                <MessageCircle size={28} />
              </div>

              <p className="mt-7 text-lg font-medium text-white">
                Have something in mind?
              </p>

              <p className="mt-3 text-sm leading-7 text-white/40">
                Share your thoughts, ask a question, or reach out about
                working together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-violet-400" />

            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
              01 / Contact
            </span>
          </div>

          <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
            Let&apos;s connect.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          {/* Contact Information */}
          <div className="flex flex-col">
            <div>
              <p className="max-w-md text-sm leading-8 text-white/45">
                I&apos;m interested in connecting with developers,
                professionals, recruiters, and people working on meaningful
                technology projects.
              </p>

              <div className="mt-12 space-y-8">
                {/* Email */}
                {siteConfig.email && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-violet-300">
                      <Mail size={19} />
                    </div>

                    <div className="min-w-0 pt-1">
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
                        Email
                      </p>

                      <a
                        href={`mailto:${siteConfig.email}`}
                        aria-label={`Send an email to ${siteConfig.email}`}
                        className="mt-2 block break-all text-sm text-white transition-colors hover:text-violet-300 focus-visible:outline-none focus-visible:text-violet-300"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                )}

                {/* Location */}
                {siteConfig.location && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-violet-300">
                      <MapPin size={19} />
                    </div>

                    <div className="pt-1">
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
                        Location
                      </p>

                      <p className="mt-2 text-sm text-white">
                        {siteConfig.location}
                      </p>
                    </div>
                  </div>
                )}

                {/* Social Profiles */}
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <div
                      key={social.label}
                      className="flex items-start gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-violet-300">
                        <Icon size={19} />
                      </div>

                      <div className="pt-1">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
                          {social.label}
                        </p>

                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${social.description} (opens in a new tab)`}
                          className="mt-2 inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-violet-300 focus-visible:outline-none focus-visible:text-violet-300"
                        >
                          {social.description}
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Availability */}
            {siteConfig.availability && (
              <div className="mt-12 rounded-2xl border border-violet-400/15 bg-violet-400/[0.04] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-40 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-400" />
                  </span>

                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                    Availability
                  </span>
                </div>

                <p className="mt-5 text-base font-medium text-white">
                  {siteConfig.availability}
                </p>

                <p className="mt-3 text-sm leading-7 text-white/45">
                  Open to discussing software development roles, internships,
                  collaborations, and interesting technical opportunities.
                </p>
              </div>
            )}
          </div>

          {/* Contact Form */}
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#101016] p-6 sm:p-9 lg:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/[0.07] blur-[100px]" />

            <div className="relative">
              <div className="mb-9">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-7 bg-violet-400" />

                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-300">
                    Send an enquiry
                  </span>
                </div>

                <h3 className="text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">
                  Send me a message.
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/40">
                  Tell me a little about what you have in mind. I&apos;ll be
                  glad to hear from you.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-white/[0.08] bg-[#0d0d13]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#111018] px-7 py-12 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-500/[0.13] blur-[100px]" />

            <div className="relative max-w-3xl">
              <div className="mb-6 flex items-center gap-3 text-violet-300">
                <Sparkles size={17} />

                <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                  Explore my work
                </span>
              </div>

              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Good conversations
                <span className="text-white/35">
                  {" "}
                  can lead to great projects.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-white/45 sm:text-base">
                Take a look at my projects to explore my development work,
                technical interests, and the solutions I&apos;ve built.
              </p>

              <Link
                href="/projects"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#111018]"
              >
                Explore Projects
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

          <div className="flex flex-wrap items-center gap-5">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile (opens in a new tab)`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:outline-none focus-visible:text-white"
                >
                  <Icon size={15} />
                  {social.label}
                  <ArrowUpRight size={14} />
                </a>
              );
            })}
          </div>
        </div>
      </footer>
    </main>
  );
}
