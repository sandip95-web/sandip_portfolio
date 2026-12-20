"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ReactNode, useRef } from "react";

interface ScrollRevealCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Full-viewport scroll-linked 3D depth wrapper.
 * Continuously responds as cards enter, cross center, and exit
 * while scrolling both down AND up.
 */
export function ScrollRevealCard({
  children,
  className,
}: ScrollRevealCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.35,
  });

  // Continuous 3D tilt, scale, and parallax across the entire viewport
  const y = useTransform(smoothProgress, [0, 0.45, 1], [32, 0, -18]);
  const rotateX = useTransform(smoothProgress, [0, 0.45, 1], [7, 0, -5]);
  const scale = useTransform(smoothProgress, [0, 0.45, 1], [0.93, 1, 0.96]);
  const opacity = useTransform(
    smoothProgress,
    [0, 0.18, 0.85, 1],
    [0.45, 1, 1, 0.7]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        style={{
          y,
          rotateX,
          scale,
          opacity,
          transformStyle: "preserve-3d",
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
