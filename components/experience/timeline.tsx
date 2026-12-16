"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";

import { AnimatedSection } from "@/components/common/animated-section";
import { Icons } from "@/components/common/icons";
import { ExperienceInterface } from "@/config/experience";

const getYearFromDate = (date: Date): string => {
  return new Date(date).getFullYear().toString();
};

const getDurationText = (
  startDate: Date,
  endDate: Date | "Present"
): string => {
  const startYear = getYearFromDate(startDate);
  const endYear =
    typeof endDate === "string" ? "Present" : getYearFromDate(endDate);
  return `${startYear} – ${endYear}`;
};

interface TimelineProps {
  experiences: ExperienceInterface[];
}

const Timeline: React.FC<TimelineProps> = ({ experiences }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const sortedExperiences = [...experiences].sort((a, b) => {
    const dateA = a.endDate === "Present" ? new Date() : a.endDate;
    const dateB = b.endDate === "Present" ? new Date() : b.endDate;
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-4xl space-y-5 pl-6"
    >
      {/* Static subtle track */}
      <span
        aria-hidden="true"
        className="absolute bottom-4 left-2 top-4 w-px bg-border/50"
      />
      {/* Animated scroll-drawn line */}
      <motion.span
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { scaleY: lineScaleY, originY: 0 }
        }
        className="absolute bottom-4 left-2 top-4 w-px bg-primary"
      />

      {sortedExperiences.map((experience, index) => {
        const visibleSkills = experience.skills.slice(0, 4);
        const extraCount = Math.max(0, experience.skills.length - 4);

        return (
          <AnimatedSection
            key={experience.id}
            delay={0.08 * index}
            variant="fadeUp"
            className="relative"
          >
            {/* Animated timeline marker */}
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                type: "spring",
                stiffness: 340,
                damping: 20,
                delay: 0.08 * index,
              }}
              className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-primary bg-background ring-4 ring-background"
            />

            <article className="group rounded-xl border border-border/80 bg-card p-4 text-card-foreground shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-md sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 flex-1 items-start gap-3.5">
                  {experience.logo && (
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border/80 bg-white p-1.5">
                      <Image
                        src={experience.logo}
                        alt={experience.company}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-foreground sm:text-lg">
                        {experience.position}
                      </h3>
                      <span className="inline-flex items-center rounded-md border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                        {getDurationText(
                          experience.startDate,
                          experience.endDate
                        )}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                      <span className="font-medium text-foreground/85">
                        {experience.company}
                      </span>
                      {experience.companyUrl && (
                        <a
                          href={experience.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${experience.company}`}
                          className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Icons.externalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <span>•</span>
                      <span>{experience.location}</span>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {experience.description[0]}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {visibleSkills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-md border border-border/70 bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground/80"
                        >
                          {skill}
                        </span>
                      ))}
                      {extraCount > 0 && (
                        <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                          +{extraCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <Link
                  href={`/experience/${experience.id}`}
                  className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-border/80 bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          </AnimatedSection>
        );
      })}
    </div>
  );
};

export default Timeline;
