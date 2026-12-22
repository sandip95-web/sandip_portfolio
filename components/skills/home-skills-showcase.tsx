"use client";

import { motion } from "framer-motion";
import React from "react";

import { ScrollRevealCard } from "@/components/common/scroll-reveal-card";
import { skills } from "@/config/skills";

const GROUPS = [
  {
    key: "Backend Development",
    title: "Backend & Databases",
    subtitle:
      "Node.js, Express, TypeScript, NestJS, MongoDB, PostgreSQL, Redis, RBAC & Stripe",
  },
  {
    key: "Tools & Workflow",
    title: "Frontend, CI/CD & Tools",
    subtitle:
      "React.js, Next.js, GitHub Actions, Docker, Git, GitHub & GitLab",
  },
  {
    key: "QA & Automation",
    title: "QA & Test Automation",
    subtitle:
      "Playwright, Cypress, Postman API testing, JMeter load testing, Zephyr, Jira & RTM",
  },
] as const;

export function HomeSkillsShowcase() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {GROUPS.map((group) => {
        const groupSkills = skills.filter((s) => s.category === group.key);

        return (
          <ScrollRevealCard key={group.key}>
            <div className="grid grid-cols-1 gap-4 border-b border-border/60 pb-7 last:border-b-0 last:pb-0 md:grid-cols-12 md:gap-8">
              {/* Left Category Label */}
              <div className="md:col-span-4">
                <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {group.subtitle}
                </p>
              </div>

              {/* Right Clean Icon-Pills (No heavy cards) */}
              <div className="flex flex-wrap items-start gap-2.5 md:col-span-8">
                {groupSkills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 400, damping: 24 }}
                      title={skill.description}
                      className="group inline-flex items-center gap-2 rounded-xl border border-border/75 bg-card/80 px-3.5 py-2 text-xs font-medium text-foreground shadow-sm transition-colors hover:border-primary/50 hover:bg-primary/[0.05] sm:text-sm"
                    >
                      <span className="text-primary transition-transform duration-200 group-hover:scale-110">
                        <Icon size={16} />
                      </span>
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </ScrollRevealCard>
        );
      })}
    </div>
  );
}
