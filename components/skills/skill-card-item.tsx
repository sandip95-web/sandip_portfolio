"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

import { ScrollRevealCard } from "@/components/common/scroll-reveal-card";

interface SkillCardItemProps {
  children: ReactNode;
}

export function SkillCardItem({ children }: SkillCardItemProps) {
  return (
    <ScrollRevealCard className="h-full">
      <motion.div
        whileHover={{ y: -5, scale: 1.015 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl rounded-tl-[26px] rounded-br-[26px] border border-border/80 bg-card p-4 text-card-foreground shadow-sm transition-colors duration-200 hover:border-primary/50 hover:shadow-lg"
      >
        {/* Ambient travelling light beam along top edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden"
        >
          <span className="card-beam block h-full w-1/3 bg-gradient-to-r from-transparent via-primary/65 to-transparent" />
        </span>

        {/* Subtle top highlight line on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary/70 to-primary/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {/* Corner radial glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-primary/10 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {children}
      </motion.div>
    </ScrollRevealCard>
  );
}
