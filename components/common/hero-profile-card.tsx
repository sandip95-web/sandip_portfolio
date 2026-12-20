"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";

import { MOTION_EASE } from "@/lib/motion";

export function HeroProfileCard() {
  const shouldReduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 240, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 240, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [9, -9]);
  const rotateY = useTransform(smoothX, [0, 1], [-9, 9]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !frameRef.current) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.15, ease: MOTION_EASE }}
      style={{ perspective: 900 }}
      className="relative flex items-center justify-center p-6 sm:p-8"
    >
      {/* Soft pulsing gradient aura */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.1, 1], opacity: [0.55, 0.9, 0.55] }
        }
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-sky-500/25 via-primary/15 to-emerald-400/25 blur-2xl"
      />

      {/* Outer dashed orbital ring */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-1 rounded-full border border-dashed border-primary/30 sm:inset-0"
      />

      {/* Inner counter-rotating iridescent arc ring */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-3 rounded-full border-2 border-transparent border-t-sky-500/70 border-r-emerald-500/50 border-b-primary/30"
      />

      {/* Interactive 3D Tilting + Floating Circular Portrait */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={
          shouldReduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        className="group relative h-56 w-56 overflow-hidden rounded-full border-4 border-background bg-card shadow-2xl ring-2 ring-primary/25 sm:h-64 sm:w-64 md:h-72 md:w-72"
      >
        <Image
          src="/profile.png"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          alt="Sandeep Maharjan - Software QA & Automation Engineer"
          sizes="(max-width: 640px) 224px, 288px"
          priority
        />
        {/* Subtle glass sheen across portrait on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      </motion.div>
    </motion.div>
  );
}
