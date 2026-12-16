"use client";

import { motion } from "framer-motion";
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
      <Link
        href="/"
        className="flex items-center space-x-2 transition-opacity hover:opacity-85"
      >
        <span className={cn(fontNorican.className, "text-2xl text-foreground")}>
          {siteConfig.authorName}
        </span>
      </Link>

      {items?.length ? (
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {items.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.disabled ? "#" : item.href}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                  item.disabled && "cursor-not-allowed opacity-60"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-muted"
                  />
                )}
                {item.title}
              </Link>
            );
          })}
        </nav>
      ) : null}

      <button
        type="button"
        aria-label={showMobileMenu ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={showMobileMenu}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 bg-background/80 text-foreground transition-colors hover:bg-muted md:hidden"
        onClick={() => setShowMobileMenu((prev) => !prev)}
      >
        {showMobileMenu ? (
          <Icons.close className="h-4 w-4" />
        ) : (
          <Icons.menu className="h-4 w-4" />
        )}
      </button>

      {showMobileMenu && items && (
        <MobileNav items={items} onClose={() => setShowMobileMenu(false)}>
          {children}
        </MobileNav>
      )}
    </div>
  );
}
