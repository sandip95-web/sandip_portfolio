"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Icons } from "@/components/common/icons";
import { MobileNav } from "@/components/common/mobile-nav";
import { siteConfig } from "@/config/site";
import { fontNorican } from "@/lib/fonts";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
}

interface MainNavProps {
  items?: NavItem[];
  children?: React.ReactNode;
}

export function MainNav({ items, children }: MainNavProps) {
  const [showMobileMenu, setShowMobileMenu] = React.useState<boolean>(false);
  const [hoveredHref, setHoveredHref] = React.useState<string | null>(null);
  const pathname = usePathname();

  React.useEffect(() => {
    setShowMobileMenu(false);
  }, [pathname]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="flex items-center gap-6 md:gap-8">
      {/* Brand Signature + Live Availability Indicator */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
      >
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-lg px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span
            className={cn(
              fontNorican.className,
              "text-2xl text-foreground transition-colors group-hover:text-primary"
            )}
          >
            {siteConfig.authorName}
          </span>
        </Link>
      </motion.div>

      {/* Desktop Navigation with Sliding Hover Pill & Active Underline */}
      {items?.length ? (
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden items-center gap-1 md:flex"
        >
          {items.map((item) => {
            const active = isRouteActive(item.href);
            const hovered = hoveredHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.disabled ? "#" : item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className={cn(
                  "relative z-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  active
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground",
                  item.disabled && "cursor-not-allowed opacity-60"
                )}
              >
                {hovered && !active && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-muted/75"
                  />
                )}
                {active && (
                  <>
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-primary/[0.08]"
                    />
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-primary"
                    />
                  </>
                )}
                {item.title}
              </Link>
            );
          })}
        </nav>
      ) : null}

      {/* Mobile Menu Toggle */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        aria-label={
          showMobileMenu ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={showMobileMenu}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 bg-background/80 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
        onClick={() => setShowMobileMenu((prev) => !prev)}
      >
        {showMobileMenu ? (
          <Icons.close className="h-4 w-4" />
        ) : (
          <Icons.menu className="h-4 w-4" />
        )}
      </motion.button>

      <AnimatePresence>
        {showMobileMenu && items && (
          <MobileNav items={items} onClose={() => setShowMobileMenu(false)}>
            {children}
          </MobileNav>
        )}
      </AnimatePresence>
    </div>
  );
}
