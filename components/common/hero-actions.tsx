"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroActions() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
      <motion.div
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
      >
        <Link
          href="/resume"
          target="_blank"
          className={cn(
            buttonVariants({ size: "lg" }),
            "group relative overflow-hidden rounded-xl px-6 shadow-md transition-shadow hover:shadow-lg"
          )}
          aria-label="View Resume"
        >
          {/* Light-sheen sweep on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          <Icons.post className="mr-2 h-4 w-4" />
          View Resume
        </Link>
      </motion.div>

      <motion.div
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
      >
        <Link
          href="/contact"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "rounded-xl px-6 backdrop-blur-sm transition-colors"
          )}
          aria-label="Contact Sandeep Maharjan"
        >
          <Icons.mail className="mr-2 h-4 w-4" />
          Contact Me
        </Link>
      </motion.div>
    </div>
  );
}
