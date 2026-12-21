"use client";

import { motion } from "framer-motion";
import {
  Award,
  Building,
  CheckCircle2,
  Globe,
  GraduationCap,
  Mail,
  Phone,
  ShieldCheck,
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

const PROFICIENCY_LEVEL: Record<string, number> = {
  Fluent: 95,
  Native: 100,
  Intermediate: 70,
  Basic: 45,
};

export const EducationSection: React.FC = () => {
  return (
    <div className="w-full space-y-10">
      {/* Top Grid: Clean Editorial Lists */}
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

      {/* Bottom Row: Upgraded Mentor Reference Spotlight + Visual Languages */}
      <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Mentor Reference Spotlight Card */}
        <div className="flex flex-col space-y-3.5 lg:col-span-8">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <UserCheck className="h-4 w-4" />
            </span>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Mentor Reference
            </h3>
          </div>

          {referencesList.map((ref) => (
            <ScrollRevealCard key={ref.email} className="flex-1">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-card via-card to-emerald-500/[0.04] p-5 shadow-sm transition-all duration-300 hover:border-emerald-500/50 hover:shadow-[0_16px_40px_-14px_rgba(16,185,129,0.2)] sm:p-6"
              >
                {/* Ambient top beam */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden"
                >
                  <span className="card-beam block h-full w-1/3 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
                </span>

                {/* Subtle corner glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-2xl"
                />

                <div>
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5">
                      {/* Stylized Avatar Monogram */}
                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white shadow-md">
                        SP
                        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-emerald-500 text-white">
                          <CheckCircle2 className="h-3 w-3" />
                        </span>
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base font-bold text-foreground sm:text-lg">
                            {ref.name}
                          </h4>
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <ShieldCheck className="h-3 w-3" />
                            Verified QA Mentor
                          </span>
                        </div>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
                          <Building className="h-3.5 w-3.5 text-primary" />
                          <span>
                            {ref.role} •{" "}
                            <span className="text-foreground/90">
                              {ref.company}
                            </span>
                          </span>
                        </p>
                      </div>
                    </div>

                    <span className="self-start rounded-full border border-border/80 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {ref.location}
                    </span>
                  </div>

                  <p className="mt-4 rounded-xl border border-border/60 bg-background/60 p-3.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    &ldquo;{ref.description}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3.5 text-xs font-medium">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {ref.relationship}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${ref.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-background px-3 py-1.5 text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{ref.phone}</span>
                    </a>
                    <a
                      href={`mailto:${ref.email}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-background px-3 py-1.5 text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      <Mail className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{ref.email}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </ScrollRevealCard>
          ))}
        </div>

        {/* Languages Card with Proficiency Bars */}
        <div className="flex flex-col space-y-3.5 lg:col-span-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Globe className="h-4 w-4" />
            </span>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Languages
            </h3>
          </div>

          <ScrollRevealCard className="flex-1">
            <div className="flex h-full flex-col justify-between space-y-4 rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
              <div className="space-y-4">
                {languagesList.map((lang, idx) => {
                  const pct = PROFICIENCY_LEVEL[lang.proficiency] ?? 75;
                  return (
                    <div key={lang.language} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-foreground">
                          {lang.language}
                        </span>
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                          {lang.proficiency}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.7,
                            delay: idx * 0.1,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-sky-500 via-primary to-emerald-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                Comfortable collaborating with local &amp; international QA / engineering teams.
              </p>
            </div>
          </ScrollRevealCard>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
