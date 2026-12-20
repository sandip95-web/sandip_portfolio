"use client";

import { motion } from "framer-motion";
import {
  Award,
  Building,
  Globe,
  GraduationCap,
  Mail,
  Phone,
  UserCheck,
} from "lucide-react";
import React from "react";

import { ScrollRevealCard } from "@/components/common/scroll-reveal-card";
import {
  achievementsList,
  educationList,
  languagesList,
  referencesList,
} from "@/config/education";

export const EducationSection: React.FC = () => {
  return (
    <div className="w-full space-y-10">
      {/* Top Grid: Clean Editorial Lists (No heavy card clutter) */}
      <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Formal Education */}
        <ScrollRevealCard>
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 border-b border-border/70 pb-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Formal Education
              </h3>
            </div>

            <div className="divide-y divide-border/60">
              {educationList.map((item) => (
                <div
                  key={item.degree}
                  className="group py-3.5 first:pt-1 last:pb-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">
                      {item.degree}
                    </h4>
                    <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                    {item.institution}
                  </p>
                  <p className="mt-1 text-xs font-medium text-foreground/80">
                    Result: {item.score}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollRevealCard>

        {/* Training, Certifications & Achievements */}
        <ScrollRevealCard>
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 border-b border-border/70 pb-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Award className="h-4 w-4" />
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Training &amp; Certifications
              </h3>
            </div>

            <div className="divide-y divide-border/60">
              {achievementsList.map((item) => (
                <div
                  key={item.title}
                  className="group py-3.5 first:pt-1 last:pb-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">
                      {item.title}
                    </h4>
                    <span className="shrink-0 rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-primary">
                    {item.issuer}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollRevealCard>
      </div>

      {/* Bottom Row: Standout Mentor Reference Card + Inline Languages */}
      <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Mentor Reference (Single Spotlight Card) */}
        <div className="space-y-3 lg:col-span-8">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <UserCheck className="h-4 w-4" />
            </span>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Mentor Reference
            </h3>
          </div>

          {referencesList.map((ref) => (
            <ScrollRevealCard key={ref.email}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 340, damping: 24 }}
                className="group relative overflow-hidden rounded-2xl rounded-br-[28px] border border-border/80 bg-card p-5 shadow-sm transition-colors duration-200 hover:border-primary/50 hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden"
                >
                  <span className="card-beam block h-full w-1/3 bg-gradient-to-r from-transparent via-emerald-500/75 to-transparent" />
                </span>

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-semibold text-foreground">
                        {ref.name}
                      </h4>
                      <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        {ref.relationship}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
                      <Building className="h-3.5 w-3.5 text-primary" />
                      {ref.role} — {ref.company}
                    </p>
                  </div>
                  <span className="self-start rounded-full border border-border/70 bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                    {ref.location}
                  </span>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {ref.description}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-3 border-t border-border/60 pt-3 text-xs font-medium">
                  <a
                    href={`tel:${ref.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/50 px-3 py-1.5 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Phone className="h-3.5 w-3.5 text-primary" />
                    <span>{ref.phone}</span>
                  </a>
                  <a
                    href={`mailto:${ref.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/50 px-3 py-1.5 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Mail className="h-3.5 w-3.5 text-primary" />
                    <span>{ref.email}</span>
                  </a>
                </div>
              </motion.div>
            </ScrollRevealCard>
          ))}
        </div>

        {/* Languages (Compact Inline Strip) */}
        <ScrollRevealCard className="space-y-3 lg:col-span-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Globe className="h-4 w-4" />
            </span>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Languages
            </h3>
          </div>

          <div className="divide-y divide-border/60 rounded-xl border border-border/60 bg-muted/20 px-4">
            {languagesList.map((lang) => (
              <div
                key={lang.language}
                className="flex items-center justify-between py-3 text-sm"
              >
                <span className="font-medium text-foreground">
                  {lang.language}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {lang.proficiency}
                </span>
              </div>
            ))}
          </div>
        </ScrollRevealCard>
      </div>
    </div>
  );
};

export default EducationSection;
