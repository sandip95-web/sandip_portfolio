"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<"default" | "pointer" | "view">(
    "default"
  );
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const trailX = useSpring(cursorX, { stiffness: 320, damping: 26, mass: 0.45 });
  const trailY = useSpring(cursorY, { stiffness: 320, damping: 26, mass: 0.45 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target?.closest('[data-cursor="view"]') &&
        !target.closest("a, button")
      ) {
        setCursorMode("view");
      } else if (
        target?.closest(
          'a, button, [role="button"], input, textarea, select, label, [data-cursor="pointer"]'
        )
      ) {
        setCursorMode("pointer");
      } else {
        setCursorMode("default");
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [cursorX, cursorY, shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  const isView = cursorMode === "view";
  const isPointer = cursorMode === "pointer";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Trailing Precision Reticle / View Badge */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.82 : isPointer ? 1.25 : 1,
          rotate: isPointer ? 45 : 0,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="fixed left-0 top-0 flex items-center justify-center"
      >
        {isView ? (
          <div className="flex h-7 items-center justify-center rounded-full border border-primary/60 bg-primary px-3 text-[10px] font-semibold tracking-wider text-primary-foreground shadow-md">
            VIEW
          </div>
        ) : (
          <div className="relative h-8 w-8">
            {/* Soft radial halo */}
            <span className="absolute inset-0 rounded-full bg-primary/10 blur-[3px]" />
            {/* 4 Precision Corner Brackets */}
            <span className="absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-primary/70 rounded-tl-[2px]" />
            <span className="absolute right-0 top-0 h-2 w-2 border-r-2 border-t-2 border-primary/70 rounded-tr-[2px]" />
            <span className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-primary/70 rounded-bl-[2px]" />
            <span className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-primary/70 rounded-br-[2px]" />
          </div>
        )}
      </motion.div>

      {/* Crisp Custom Pointer Arrow (instant 1:1 tracking) */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          opacity: visible && !isView ? 1 : 0,
          scale: isPressed ? 0.85 : isPointer ? 1.12 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="fixed left-0 top-0"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="-translate-x-[2px] -translate-y-[2px] drop-shadow-sm"
        >
          <path
            d="M4 3L19 11.5L11.8 13.4L8.5 20L4 3Z"
            className="fill-primary stroke-background"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
