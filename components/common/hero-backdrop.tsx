"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Radial dot grid */}
      <div className="absolute inset-0 hero-grid-bg [mask-image:radial-gradient(ellipse_70%_65%_at_50%_40%,#000_55%,transparent_100%)]" />

      {/* Animated gradient orb */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 28, -20, 0],
                y: [0, -18, 16, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-4 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-primary/15 via-primary/5 to-emerald-500/10 blur-3xl"
      />

      {/* Subtle floating geometric shapes */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -12, 0], rotate: [0, 8, 0] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:block absolute left-[10%] top-16 h-12 w-12 rounded-2xl border border-primary/15 bg-primary/[0.03]"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 14, 0], rotate: [0, -10, 0] }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="hidden sm:block absolute right-[12%] top-24 h-8 w-8 rounded-full border border-emerald-500/20 bg-emerald-500/[0.04]"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -10, 0], x: [0, 8, 0] }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="hidden md:block absolute left-[18%] bottom-12 h-5 w-5 rounded-md border border-border/80 bg-card/50"
      />
    </div>
  );
}
