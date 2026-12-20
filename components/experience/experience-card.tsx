"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { Icons } from "@/components/common/icons";
import { ScrollRevealCard } from "@/components/common/scroll-reveal-card";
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

interface ExperienceCardProps {
  experience: ExperienceInterface;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
}) => {
  const visibleSkills = experience.skills.slice(0, 3);
  const extraCount = Math.max(0, experience.skills.length - 3);

  return (
    <ScrollRevealCard className="h-full">
      <motion.article
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: "spring", stiffness: 340, damping: 24 }}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl rounded-br-[32px] border border-border/80 bg-card p-4 text-card-foreground shadow-sm transition-colors duration-200 hover:border-primary/50 hover:shadow-xl sm:p-5"
      >
        {/* Ambient travelling light beam along top edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden"
        >
          <span className="card-beam block h-full w-1/3 bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
        </span>

        {/* Top gradient accent on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary/75 to-primary/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {/* Left accent rail on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 left-0 w-[3px] origin-center scale-y-0 rounded-r-full bg-primary transition-transform duration-300 group-hover:scale-y-100"
        />

        <div className="flex items-start gap-3.5">
          {experience.logo && (
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-border/80 bg-white p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src={experience.logo}
                alt={experience.company}
                width={44}
                height={44}
                className="h-full w-full object-contain"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5">
                <h3 className="truncate text-base font-semibold text-foreground transition-colors group-hover:text-primary sm:text-lg">
                  {experience.position}
                </h3>
                {experience.companyUrl && (
                  <a
                    href={experience.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${experience.company}`}
                    className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Icons.externalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <span className="inline-flex shrink-0 items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                {getDurationText(experience.startDate, experience.endDate)}
              </span>
            </div>

            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground sm:text-sm">
              <span className="font-medium text-foreground/85">
                {experience.company}
              </span>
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
                  className="inline-flex items-center rounded-md border border-border/70 bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground/80 transition-colors group-hover:border-primary/25"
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

        <div className="mt-4 flex justify-end border-t border-border/60 pt-3">
          <Link
            href={`/experience/${experience.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </motion.article>
    </ScrollRevealCard>
  );
};

export default ExperienceCard;
