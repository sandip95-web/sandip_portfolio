import Link from "next/link";
import * as React from "react";

import { buttonVariants } from "@/components/ui/button";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/config/socials";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer
      className={cn(
        "mt-12 border-t border-border/60 bg-muted/25",
        className
      )}
    >
      <div className="container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
          <p className="text-sm font-semibold text-foreground">
            {siteConfig.authorName}
          </p>
          <p className="text-xs text-muted-foreground">
            Software QA &amp; Automation Engineer | Backend Developer
          </p>
          <p className="text-xs text-muted-foreground/80">
            &copy; 2026 {siteConfig.authorName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {SocialLinks.map((item) => (
            <CustomTooltip icon={item.icon} text={item.username} key={item.name}>
              <Link
                href={item.link}
                target={item.link.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  item.link.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={item.name}
                className={cn(
                  buttonVariants({
                    variant: "ghost",
                    size: "icon",
                  }),
                  "h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
              </Link>
            </CustomTooltip>
          ))}
        </div>
      </div>
    </footer>
  );
}
