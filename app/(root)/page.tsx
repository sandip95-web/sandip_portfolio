import { ArrowRight, MapPin } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { CopyEmailButton } from "@/components/common/copy-email-button";
import { HeroActions } from "@/components/common/hero-actions";
import { HeroBackdrop } from "@/components/common/hero-backdrop";
import { HeroProfileCard } from "@/components/common/hero-profile-card";
import { Icons } from "@/components/common/icons";
import { TechMarquee } from "@/components/common/tech-marquee";
import EducationSection from "@/components/education/education-card";
import { HomeExperienceList } from "@/components/experience/home-experience-list";
import FeaturedProjectTabs from "@/components/projects/featured-project-tabs";
import { HomeSkillsShowcase } from "@/components/skills/home-skills-showcase";
import { Button } from "@/components/ui/button";
import { experiences } from "@/config/experience";
import { pagesConfig } from "@/config/pages";
import { featuredProjects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${pagesConfig.home.metadata.title} | ${siteConfig.authorName}`,
  description:
    "Sandeep Maharjan — Backend Developer with 2+ years in Node.js, Express, TypeScript, and MongoDB, plus React/Next.js full-stack and Software QA (Playwright, Cypress, JMeter, Zephyr).",
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function IndexPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.authorName,
    url: siteConfig.url,
    image: `${siteConfig.url}/profile.png`,
    jobTitle: "Backend Developer | Full-Stack & Software QA",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lalitpur",
      addressRegion: "Bagmati Province",
      addressCountry: "Nepal",
    },
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.portfolio,
    ],
  };

  return (
    <ClientPageWrapper>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero Section (Full-bleed swimming fish backdrop + 2-column split layout) */}
      <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-12 sm:py-16 md:py-24">
        <HeroBackdrop />

        <div className="container mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Intro, Bio & CTAs */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <AnimatedText delay={0.05} className="mb-4">
              <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-border/80 bg-card/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm lg:justify-start">
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to Backend, Full-Stack &amp; QA roles
                </span>
                <span className="hidden sm:inline text-border">•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  Lalitpur, Nepal
                </span>
              </div>
            </AnimatedText>

            <AnimatedText
              as="h1"
              delay={0.12}
              className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl md:text-6xl"
            >
              Sandeep{" "}
              <span className="bg-gradient-to-r from-primary via-sky-600 to-emerald-600 bg-clip-text text-transparent dark:via-sky-400 dark:to-emerald-400">
                Maharjan
              </span>
            </AnimatedText>

            <AnimatedText
              as="p"
              delay={0.18}
              className="mt-3 text-base font-semibold text-primary sm:text-lg md:text-xl"
            >
              Backend Developer • Node.js, TypeScript &amp; QA Automation
            </AnimatedText>

            <AnimatedText
              as="p"
              delay={0.24}
              className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-7"
            >
              Backend Developer with 2+ years of experience building REST APIs
              with Node.js, Express.js, TypeScript, and MongoDB—powering 200+
              cafes and enterprise CRMs. Also experienced in React/Next.js,
              Stripe payments, and Software QA to ship reliable, edge-case-tested
              releases.
            </AnimatedText>

            {/* Primary & Secondary CTAs */}
            <AnimatedText delay={0.3} className="mt-7">
              <HeroActions />
            </AnimatedText>

            {/* Clean Social & Direct Contact Links */}
            <AnimatedText
              delay={0.36}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground lg:justify-start"
            >
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                aria-label="GitHub profile"
              >
                <Icons.gitHub className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span className="text-border">/</span>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                aria-label="LinkedIn profile"
              >
                <Icons.linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-border">/</span>
              <CopyEmailButton />
            </AnimatedText>
          </div>

          {/* Right Column: Animated Circular Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <HeroProfileCard />
          </div>
        </div>

        {/* Scroll to Explore Cue */}
        <div className="mt-10 flex justify-center">
          <a
            href="#projects"
            aria-label="Scroll to Featured Projects"
            className="group inline-flex flex-col items-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Explore projects</span>
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-border/80 bg-card/70 p-1">
              <span className="h-1.5 w-1 animate-bounce rounded-full bg-primary" />
            </span>
          </a>
        </div>
      </section>

      {/* Technology Marquee */}
      <TechMarquee />

      {/* Featured Projects Section (Visual Card Centerpiece) */}
      <AnimatedSection
        direction="up"
        className="space-y-8 border-t border-border/50 py-14 md:py-16"
        id="projects"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-2 text-center">
          <h2 className="font-heading text-2xl tracking-tight sm:text-3xl md:text-4xl">
            Featured Projects
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Production backend systems, full-stack platforms, and QA test automation suites.
          </p>
        </div>
        <FeaturedProjectTabs projects={featuredProjects} />
        <div className="flex justify-center pt-1">
          <Link href="/projects">
            <Button
              variant="outline"
              size="sm"
              className="group rounded-xl px-4 text-xs sm:text-sm"
            >
              View All Projects
              <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </AnimatedSection>

      {/* Skills Section (Clean Categorized Icon-Pills) */}
      <AnimatedSection
        direction="up"
        className="space-y-8 border-t border-border/50 py-14 md:py-16"
        id="skills"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-2 text-center">
          <h2 className="font-heading text-2xl tracking-tight sm:text-3xl md:text-4xl">
            Skills &amp; Technical Stack
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Focused on Backend Engineering, complemented by Frontend tooling and Software QA.
          </p>
        </div>
        <HomeSkillsShowcase />
        <div className="flex justify-center pt-1">
          <Link href="/skills">
            <Button
              variant="outline"
              size="sm"
              className="group rounded-xl px-4 text-xs sm:text-sm"
            >
              Explore Detailed Skills
              <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </AnimatedSection>

      {/* Experience Section (Editorial Timeline) */}
      <AnimatedSection
        direction="up"
        className="space-y-8 border-t border-border/50 py-14 md:py-16"
        id="experience"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-2 text-center">
          <h2 className="font-heading text-2xl tracking-tight sm:text-3xl md:text-4xl">
            Work Experience
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            {pagesConfig.experience.description}
          </p>
        </div>
        <HomeExperienceList experiences={experiences} />
        <div className="flex justify-center pt-1">
          <Link href="/experience">
            <Button
              variant="outline"
              size="sm"
              className="group rounded-xl px-4 text-xs sm:text-sm"
            >
              Full Experience Timeline
              <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </AnimatedSection>

      {/* Education, Certifications & Mentor References Section */}
      <AnimatedSection
        direction="up"
        className="space-y-8 border-t border-border/50 py-14 md:py-16"
        id="education"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-2 text-center">
          <h2 className="font-heading text-2xl tracking-tight sm:text-3xl md:text-4xl">
            Education, Training &amp; Reference
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Academic degree, QA training, achievements, and verified mentor reference.
          </p>
        </div>
        <div className="mx-auto w-full max-w-5xl">
          <EducationSection />
        </div>
      </AnimatedSection>

      {/* Bottom Recruiter Call-to-Action Strip */}
      <AnimatedSection
        direction="up"
        className="border-t border-border/50 py-12 md:py-14"
      >
        <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card via-card to-primary/[0.04] p-6 text-center shadow-sm sm:p-8 md:flex-row md:text-left">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-500/0 via-primary/70 to-emerald-500/0"
          />
          <div className="space-y-1.5">
            <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
              Looking for a Backend, Full-Stack, or QA Engineer?
            </h2>
            <p className="max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              2+ years building production Node.js, TypeScript, and MongoDB APIs (200+ cafes, CRM RBAC, Stripe), React/Next.js frontends, and Playwright/JMeter QA suites.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/resume"
              target="_blank"
              className="group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-xl bg-primary px-5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-sm"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <Icons.post className="mr-2 h-4 w-4" />
              View Resume
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-background px-5 text-xs font-semibold text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-sm"
            >
              <Icons.mail className="mr-2 h-4 w-4" />
              Contact Me
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
