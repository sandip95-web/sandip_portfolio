"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SkillCardItemProps {
  children: ReactNode;
}

export function SkillCardItem({ children }: SkillCardItemProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border/80 bg-card p-4 text-card-foreground shadow-sm transition-colors duration-200 hover:border-primary/50 hover:shadow-lg"
    >
      {/* Subtle top highlight line on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary/70 to-primary/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );
}
