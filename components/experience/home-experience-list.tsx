"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";

import { Icons } from "@/components/common/icons";
import { ScrollRevealCard } from "@/components/common/scroll-reveal-card";
import { ExperienceInterface } from "@/config/experience";

const formatPeriod = (startDate: Date, endDate: Date | "Present") => {
  const opts: Intl.DateTimeFormatOptions = {
    month: "short",
    year: "numeric",
  };
  const start = new Date(startDate).toLocaleDateString("en-US", opts);
  const end =
    typeof endDate === "string"
      ? "Present"
      : new Date(endDate).toLocaleDateString("en-US", opts);
  return `${start} – ${end}`;
};

interface HomeExperienceListProps {
  experiences: ExperienceInterface[];
}

export function HomeExperienceList({ experiences }: HomeExperienceListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 60%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-4xl space-y-8 pl-6 sm:pl-8"
    >
      {/* Subtle static track + scroll-drawn active line */}
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-2 top-2 w-px bg-border/60"
      />
      <motion.span
        aria-hidden="true"
        style={
          shouldReduceMotion ? undefined : { scaleY: lineScaleY, originY: 0 }
        }
        className="absolute bottom-2 left-2 top-2 w-px bg-primary"
      />

      {experiences.map((exp, index) => (
        <ScrollRevealCard key={exp.id} className="relative">
          {/* Timeline dot */}
          <motion.span
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 22,
              delay: 0.06 * index,
            }}
            className="absolute -left-[22px] top-2 h-3 w-3 rounded-full border-2 border-primary bg-background ring-4 ring-background sm:-left-[30px]"
          />

          <div className="group border-b border-border/60 pb-7 last:border-b-0 last:pb-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
                {exp.logo && (
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-border/80 bg-white p-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      width={44}
                      height={44}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-foreground transition-colors group-hover:text-primary sm:text-lg">
                      {exp.position}
                    </h3>
                    {exp.companyUrl && (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${exp.company}`}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Icons.externalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    <span className="font-medium text-foreground/85">
                      {exp.company}
                    </span>{" "}
                    • {exp.location}
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
                {formatPeriod(exp.startDate, exp.endDate)}
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:pl-[58px] sm:text-sm">
              {exp.description[0]}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 sm:pl-[58px]">
              <div className="flex flex-wrap items-center gap-1.5">
                {exp.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-muted/70 px-2 py-0.5 text-[11px] font-medium text-foreground/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <Link
                href={`/experience/${exp.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollRevealCard>
      ))}
    </div>
  );
}
