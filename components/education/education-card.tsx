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

import {
  achievementsList,
  educationList,
  languagesList,
  referencesList,
} from "@/config/education";
import { fadeUp, staggerContainer } from "@/lib/motion";

export const EducationSection: React.FC = () => {
  return (
    <div className="w-full space-y-8">
      {/* Top Grid: Formal Education & Training/Achievements */}
      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Education Column */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <GraduationCap className="h-4 w-4" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Formal Education
            </h3>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-3"
          >
            {educationList.map((item) => (
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                key={item.degree}
                className="group relative overflow-hidden rounded-xl border border-border/80 bg-card p-4 shadow-sm transition-colors duration-200 hover:border-primary/50 hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 left-0 w-[3px] origin-center scale-y-0 rounded-r-full bg-primary transition-transform duration-300 group-hover:scale-y-100"
                />
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    {item.degree}
                  </h4>
                  <span className="shrink-0 rounded-md border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                    {item.year}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {item.institution}
                </p>
                <p className="mt-2 text-xs font-medium text-foreground/85">
                  Result: {item.score}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Training, Certifications & Achievements Column */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Award className="h-4 w-4" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Training &amp; Certifications
            </h3>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-3"
          >
            {achievementsList.map((item) => (
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                key={item.title}
                className="group relative overflow-hidden rounded-xl border border-border/80 bg-card p-4 shadow-sm transition-colors duration-200 hover:border-primary/50 hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 left-0 w-[3px] origin-center scale-y-0 rounded-r-full bg-primary transition-transform duration-300 group-hover:scale-y-100"
                />
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    {item.title}
                  </h4>
                  <span className="shrink-0 rounded-md border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                    {item.year}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-primary">
                  {item.issuer}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Grid: Mentor Reference & Languages */}
      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Mentor Reference */}
        <div className="space-y-3.5 lg:col-span-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <UserCheck className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Mentor Reference
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {referencesList.map((ref) => (
              <div
                key={ref.email}
                className="group relative overflow-hidden rounded-xl border border-border/80 bg-card p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-500/80 to-emerald-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-semibold text-foreground">
                        {ref.name}
                      </h4>
                      <span className="inline-flex items-center rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        {ref.relationship}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
                      <Building className="h-3.5 w-3.5 text-primary" />
                      {ref.role} — {ref.company}
                    </p>
                  </div>
                  <span className="self-start rounded-md border border-border/70 bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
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
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Globe className="h-4 w-4" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Languages
            </h3>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-2.5"
          >
            {languagesList.map((lang) => (
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                key={lang.language}
                className="flex items-center justify-between rounded-xl border border-border/80 bg-card px-4 py-3 shadow-sm transition-colors hover:border-primary/50 hover:shadow-md"
              >
                <span className="text-sm font-medium text-foreground">
                  {lang.language}
                </span>
                <span className="rounded-md border border-border/70 bg-muted/70 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  {lang.proficiency}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
