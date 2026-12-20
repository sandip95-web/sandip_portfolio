"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Play, Server, Terminal } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { TiltCard } from "@/components/projects/tilt-card";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const QA_CHECKS = [
  { label: "User registration & auth flow", tag: "Playwright POM" },
  { label: "Cart, search & checkout suite", tag: "Data-Driven" },
  { label: "Test Plan, Cases & RTM", tag: "Google Sheets" },
  { label: "Defect triage & lifecycle", tag: "Jira" },
] as const;

const BACKEND_CHECKS = [
  { label: "CRM lead pools & RBAC APIs", tag: "Node.js + TS" },
  { label: "Redis caching & BullMQ queues", tag: "Scalability" },
  { label: "Load testing & bottleneck tuning", tag: "JMeter" },
  { label: "MongoDB & PostgreSQL schemas", tag: "Databases" },
] as const;

export function HeroProfileCard() {
  const [activeTab, setActiveTab] = useState<"qa" | "backend">("qa");
  const items = activeTab === "qa" ? QA_CHECKS : BACKEND_CHECKS;

  return (
    <TiltCard className="group w-full max-w-md">
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.18, ease: MOTION_EASE }}
        className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/85 shadow-xl backdrop-blur-md transition-colors duration-300 group-hover:border-primary/50"
      >
        {/* Top gradient highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-sky-500 via-primary to-emerald-500"
        />

        {/* Subtle ambient corner glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Window / IDE Top Bar */}
        <div className="flex items-center justify-between border-b border-border/60 bg-muted/40 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <Terminal className="h-3 w-3 text-primary" />
            sandeep.workspace
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            ACTIVE
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {/* Profile Identity Strip */}
          <div className="flex items-center gap-3.5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 border-primary/30 bg-muted shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/profile.png"
                fill
                className="object-cover"
                alt="Sandeep Maharjan - Software QA & Automation Engineer"
                sizes="56px"
                priority
              />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <h2 className="truncate font-heading text-base font-semibold text-foreground sm:text-lg">
                Sandeep Maharjan
              </h2>
              <p className="text-xs font-medium text-primary">
                TechAxis QA • 2+ Yrs Backend
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                B.Sc. CSIT • Lalitpur, Nepal
              </p>
            </div>
          </div>

          {/* Interactive Mode Switcher inside Card */}
          <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl border border-border/70 bg-muted/50 p-1">
            <button
              type="button"
              onClick={() => setActiveTab("qa")}
              className={cn(
                "relative z-0 flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors",
                activeTab === "qa"
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {activeTab === "qa" && (
                <motion.span
                  layoutId="hero-card-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-primary shadow-sm"
                />
              )}
              <Play className="h-3 w-3" />
              QA &amp; Automation
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("backend")}
              className={cn(
                "relative z-0 flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors",
                activeTab === "backend"
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {activeTab === "backend" && (
                <motion.span
                  layoutId="hero-card-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-primary shadow-sm"
                />
              )}
              <Server className="h-3 w-3" />
              Backend &amp; Load
            </button>
          </div>

          {/* Animated Checklist Window */}
          <div className="mt-3.5 min-h-[168px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="space-y-2"
              >
                {items.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: idx * 0.05,
                      ease: MOTION_EASE,
                    }}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-background/80 px-3 py-2 text-left transition-colors hover:border-primary/35"
                  >
                    <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                      {item.tag}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  );
}
