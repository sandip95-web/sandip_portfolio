import { ArrowRight, MapPin } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { HeroActions } from "@/components/common/hero-actions";
import { HeroBackdrop } from "@/components/common/hero-backdrop";
import { Icons } from "@/components/common/icons";
import { RotatingRole } from "@/components/common/rotating-role";
import { TechMarquee } from "@/components/common/tech-marquee";
import EducationSection from "@/components/education/education-card";
import ExperienceCard from "@/components/experience/experience-card";
import FeaturedProjectTabs from "@/components/projects/featured-project-tabs";
import FeaturedSkillTabs from "@/components/skills/featured-skill-tabs";
import { Button } from "@/components/ui/button";
import { experiences } from "@/config/experience";
import { pagesConfig } from "@/config/pages";
import { featuredProjects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${pagesConfig.home.metadata.title} | ${siteConfig.authorName}`,
  description:
    "Sandeep Maharjan — Software QA & Automation Engineer | Backend Developer with hands-on experience in Playwright, API testing, JMeter, Node.js, and TypeScript.",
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
    jobTitle: "Software QA & Automation Engineer | Backend Developer",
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

      {/* Hero Section */}
      <section className="relative overflow-hidden py-14 sm:py-20 md:py-24">
        <HeroBackdrop />

        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <AnimatedText delay={0.05} className="mb-5">
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full border-2 border-border bg-card shadow-md ring-4 ring-background">
              <Image
                src="/profile.png"
                fill
                className="object-cover"
                alt="Sandeep Maharjan - Software QA & Automation Engineer"
                sizes="112px"
                priority
              />
            </div>
          </AnimatedText>

          <AnimatedText delay={0.1} className="mb-4">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-border/80 bg-card/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
              <span className="inline-flex items-center gap-1.5 text-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to QA Intern, Trainee &amp; Junior QA roles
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
            delay={0.16}
            className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            Sandeep Maharjan
          </AnimatedText>

          <AnimatedText
            as="div"
            delay={0.22}
            className="mt-3 flex flex-col items-center justify-center gap-0.5 text-base sm:flex-row sm:gap-2 sm:text-lg md:text-xl"
          >
            <RotatingRole />
            <span className="hidden text-muted-foreground/60 sm:inline">•</span>
            <span className="text-sm font-medium text-muted-foreground sm:text-base">
              QA &amp; Backend Engineering
            </span>
          </AnimatedText>

          <AnimatedText
            as="p"
            delay={0.28}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-7"
          >
            I break bugs before users find them and build backends that scale.
            With hands-on experience in Node.js and TypeScript, alongside
            practical QA work in Playwright, API testing, and JMeter, I bring
            development and quality engineering together.
          </AnimatedText>

          {/* Primary & Secondary CTAs */}
          <AnimatedText delay={0.34} className="mt-7">
            <HeroActions />
          </AnimatedText>

          {/* Clean Social & Direct Contact Links */}
          <AnimatedText
            delay={0.4}
            className="mt-6 flex items-center justify-center gap-5 text-xs font-medium text-muted-foreground"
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
            <a
              href="mailto:sandipmaharjan95@gmail.com"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              aria-label="Send email to sandipmaharjan95@gmail.com"
            >
              <Icons.mail className="h-4 w-4" />
              <span>sandipmaharjan95@gmail.com</span>
            </a>
          </AnimatedText>
        </div>
      </section>

      {/* Technology Marquee */}
      <TechMarquee />

      {/* Featured Projects Section */}
      <AnimatedSection
        direction="up"
        className="my-8 space-y-6 rounded-2xl border border-border/60 bg-muted/40 px-4 py-10 sm:px-6 md:my-12 md:py-12"
        id="projects"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-2 text-center">
          <h2 className="font-heading text-2xl tracking-tight sm:text-3xl md:text-4xl">
            Featured Projects
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Filter between QA test automation suites and production backend platforms.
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

      {/* Skills Section */}
      <AnimatedSection
        direction="up"
        className="my-8 space-y-6 py-8 md:my-12 md:py-10"
        id="skills"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-2 text-center">
          <h2 className="font-heading text-2xl tracking-tight sm:text-3xl md:text-4xl">
            Skills &amp; Technical Stack
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Organized across QA &amp; automation, backend engineering, and daily tooling.
          </p>
        </div>
        <FeaturedSkillTabs />
        <div className="flex justify-center pt-1">
          <Link href="/skills">
            <Button
              variant="outline"
              size="sm"
              className="group rounded-xl px-4 text-xs sm:text-sm"
            >
              Explore All Skills
              <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </AnimatedSection>

      {/* Experience Section */}
      <AnimatedSection
        direction="up"
        className="my-8 space-y-6 rounded-2xl border border-border/60 bg-muted/40 px-4 py-10 sm:px-6 md:my-12 md:py-12"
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
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {experiences.map((experience, index) => (
            <AnimatedSection
              key={experience.id}
              delay={0.08 * (index + 1)}
              direction="up"
              className="h-full"
            >
              <ExperienceCard experience={experience} />
            </AnimatedSection>
          ))}
        </div>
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
        className="my-8 space-y-6 py-8 md:my-12 md:py-10"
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
    </ClientPageWrapper>
  );
}
