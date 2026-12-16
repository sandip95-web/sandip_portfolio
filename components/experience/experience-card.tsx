"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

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

interface ExperienceCardProps {
  experience: ExperienceInterface;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
}) => {
  const visibleSkills = experience.skills.slice(0, 3);
  const extraCount = Math.max(0, experience.skills.length - 3);

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-border/80 bg-card p-4 text-card-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-5">
      <div className="flex items-start gap-3.5">
        {experience.logo && (
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border/80 bg-white p-1.5">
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
              <h3 className="truncate text-base font-semibold text-foreground sm:text-lg">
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
            <span className="inline-flex shrink-0 items-center rounded-md border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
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

      <div className="mt-4 flex justify-end border-t border-border/60 pt-3">
        <Link
          href={`/experience/${experience.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
};

export default ExperienceCard;
