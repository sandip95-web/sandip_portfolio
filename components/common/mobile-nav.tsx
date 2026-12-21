"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { siteConfig } from "@/config/site";
import { useLockBody } from "@/hooks/use-lock-body";
import { fontNorican } from "@/lib/fonts";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  items: { title: string; href: string; disabled?: boolean }[];
  onClose?: () => void;
  children?: React.ReactNode;
}

export function MobileNav({ items, onClose, children }: MobileNavProps) {
  useLockBody();
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 top-16 z-50 bg-background/60 backdrop-blur-sm md:hidden"
    >
      <div
        className="fixed inset-0 top-16"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.97 }}
        transition={{ duration: 0.22, ease: MOTION_EASE }}
        className="relative z-10 mx-4 mt-3 grid gap-3 rounded-2xl border border-border bg-popover/95 p-4 text-popover-foreground shadow-xl backdrop-blur-md"
      >
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center space-x-2 border-b border-border/60 px-2 pb-2"
        >
          <span className={cn(fontNorican.className, "text-xl text-foreground")}>
            {siteConfig.authorName}
          </span>
        </Link>
        <nav aria-label="Mobile navigation" className="grid gap-1">
          {items.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.disabled ? "#" : item.href}
                onClick={onClose}
                className={cn(
                  "flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  item.disabled && "cursor-not-allowed opacity-60"
                )}
              >
                {item.title}
              </Link>
            );
          })}
          <Link
            href="/resume"
            target="_blank"
            onClick={onClose}
            className="mt-2 flex w-full items-center justify-center rounded-xl bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm"
          >
            View Resume
          </Link>
        </nav>
        {children ? (
          <div className="border-t border-border/60 pt-3">{children}</div>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
