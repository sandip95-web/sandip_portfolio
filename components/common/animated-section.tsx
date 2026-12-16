"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

import {
  MOTION_EASE,
  MotionVariantName,
  motionVariantsMap,
} from "@/lib/motion";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  variant?: MotionVariantName;
  id?: string;
}

const directionToVariant: Record<
  NonNullable<AnimatedSectionProps["direction"]>,
  MotionVariantName
> = {
  up: "fadeUp",
  down: "fadeUp",
  left: "slideLeft",
  right: "slideRight",
};

export const AnimatedSection = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  variant,
  id,
}: AnimatedSectionProps) => {
  const chosenVariant = variant ?? directionToVariant[direction];
  const baseVariants = motionVariantsMap[chosenVariant];

  return (
    <motion.div
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      variants={baseVariants}
      transition={
        delay > 0 ? { duration: 0.45, delay, ease: MOTION_EASE } : undefined
      }
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
};
