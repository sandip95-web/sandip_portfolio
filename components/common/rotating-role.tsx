"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const SPECIALTIES = [
  "Playwright & TypeScript Automation",
  "REST API & JMeter Load Testing",
  "Node.js & Express Backend Systems",
] as const;

export function RotatingRole() {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % SPECIALTIES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <span className="text-xs font-medium text-muted-foreground sm:text-sm">
        Playwright Automation • API &amp; JMeter Testing • Node.js Backends
      </span>
    );
  }

  return (
    <div className="flex h-6 items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={SPECIALTIES[index]}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block whitespace-nowrap text-xs font-medium text-muted-foreground sm:text-sm"
        >
          {SPECIALTIES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
