"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { siteConfig } from "@/config/site";
import { useLockBody } from "@/hooks/use-lock-body";
import { fontNorican } from "@/lib/fonts";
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
    <div className="fixed inset-0 top-16 z-50 bg-background/60 backdrop-blur-sm md:hidden">
      <div
        className="fixed inset-0 top-16"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-4 mt-3 grid gap-4 rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg animate-in slide-in-from-top-4 duration-200">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center space-x-2 px-2 pb-1 border-b border-border/60"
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
                  "flex w-full items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-muted text-foreground font-semibold"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  item.disabled && "cursor-not-allowed opacity-60"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
        {children ? (
          <div className="border-t border-border/60 pt-3">{children}</div>
        ) : null}
      </div>
    </div>
  );
}
