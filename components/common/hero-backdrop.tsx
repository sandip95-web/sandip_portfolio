"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect } from "react";

interface FishConfig {
  id: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  direction: "ltr" | "rtl";
  opacity: number;
  colorClass: string;
}

const FISH_LIST: FishConfig[] = [
  {
    id: "fish-1",
    top: "18%",
    size: 46,
    duration: 18,
    delay: 0,
    direction: "ltr",
    opacity: 0.35,
    colorClass: "text-sky-500 dark:text-sky-400",
  },
  {
    id: "fish-2",
    top: "36%",
    size: 32,
    duration: 14,
    delay: 2.5,
    direction: "rtl",
    opacity: 0.28,
    colorClass: "text-teal-500 dark:text-teal-400",
  },
  {
    id: "fish-3",
    top: "64%",
    size: 52,
    duration: 21,
    delay: 4,
    direction: "ltr",
    opacity: 0.24,
    colorClass: "text-cyan-500 dark:text-cyan-400",
  },
  {
    id: "fish-4",
    top: "78%",
    size: 28,
    duration: 15,
    delay: 1.2,
    direction: "rtl",
    opacity: 0.3,
    colorClass: "text-indigo-500 dark:text-indigo-400",
  },
  {
    id: "fish-5",
    top: "50%",
    size: 24,
    duration: 12,
    delay: 6,
    direction: "ltr",
    opacity: 0.22,
    colorClass: "text-emerald-500 dark:text-emerald-400",
  },
];

const BUBBLES = [
  { left: "16%", size: 8, duration: 7, delay: 0 },
  { left: "28%", size: 5, duration: 5.5, delay: 1.5 },
  { left: "72%", size: 7, duration: 6.5, delay: 0.8 },
  { left: "84%", size: 5, duration: 6, delay: 2.4 },
];

function SwimmingFish({
  fish,
  reducedMotion,
}: {
  fish: FishConfig;
  reducedMotion: boolean;
}) {
  const isRtl = fish.direction === "rtl";

  if (reducedMotion) return null;

  return (
    <motion.div
      style={{ top: fish.top, opacity: fish.opacity }}
      initial={{ x: isRtl ? "108vw" : "-12vw" }}
      animate={{
        x: isRtl ? "-14vw" : "108vw",
        y: [0, -10, 6, -6, 0],
      }}
      transition={{
        x: {
          duration: fish.duration,
          repeat: Infinity,
          ease: "linear",
          delay: fish.delay,
        },
        y: {
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className={`absolute left-0 ${fish.colorClass}`}
    >
      <svg
        width={fish.size}
        height={fish.size * 0.6}
        viewBox="0 0 64 38"
        fill="none"
        style={{ transform: isRtl ? "scaleX(-1)" : undefined }}
        aria-hidden="true"
      >
        {/* Body */}
        <path
          d="M16 19C22 9 36 6 50 15C54 17.5 57 19 57 19C57 19 54 20.5 50 23C36 32 22 29 16 19Z"
          fill="currentColor"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        {/* Animated Tail Fin */}
        <motion.path
          d="M17 19L4 10C6 15 6 23 4 28L17 19Z"
          fill="currentColor"
          fillOpacity="0.6"
          animate={{ rotate: [-10, 10, -10] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "17px 19px" }}
        />
        {/* Dorsal Fin */}
        <path
          d="M28 11C31 6 36 6 39 10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Eye */}
        <circle cx="48" cy="17.5" r="1.8" fill="currentColor" />
      </svg>
    </motion.div>
  );
}

export function HeroBackdrop() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(40);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const waterGlow = useMotionTemplate`radial-gradient(460px circle at ${smoothX}% ${smoothY}%, rgba(14, 165, 233, 0.14), transparent 68%)`;

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 100);
      mouseY.set(Math.min(100, (e.clientY / 640) * 100));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Full-bleed ocean/aqua ambient tint with zero hard edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-500/[0.07] via-cyan-500/[0.03] to-transparent" />

      {/* Interactive underwater cursor spotlight */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ background: waterGlow }}
          className="absolute inset-0"
        />
      )}

      {/* Swimming fish */}
      {FISH_LIST.map((fish) => (
        <SwimmingFish
          key={fish.id}
          fish={fish}
          reducedMotion={shouldReduceMotion}
        />
      ))}

      {/* Gentle rising water bubbles */}
      {!shouldReduceMotion &&
        BUBBLES.map((bubble, i) => (
          <motion.span
            key={i}
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
            }}
            initial={{ bottom: "-12px", opacity: 0 }}
            animate={{
              bottom: ["0%", "90%"],
              opacity: [0, 0.45, 0],
              x: [0, 6, -6, 0],
            }}
            transition={{
              duration: bubble.duration,
              repeat: Infinity,
              delay: bubble.delay,
              ease: "easeOut",
            }}
            className="absolute rounded-full border border-sky-400/50 bg-sky-400/15"
          />
        ))}
    </div>
  );
}
