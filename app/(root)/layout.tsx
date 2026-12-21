import Link from "next/link";

import { BackToTop } from "@/components/common/back-to-top";
import { Icons } from "@/components/common/icons";
import { MainNav } from "@/components/common/main-nav";
import { ModeToggle } from "@/components/common/mode-toggle";
import { NavbarShell } from "@/components/common/navbar-shell";
import { SiteFooter } from "@/components/common/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { routesConfig } from "@/config/routes";
import { cn } from "@/lib/utils";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <NavbarShell>
        <MainNav items={routesConfig.mainNav} />
        <div className="flex items-center gap-2.5">
          <Link
            href="/resume"
            target="_blank"
            className={cn(
              buttonVariants({ size: "sm" }),
              "group relative hidden h-9 overflow-hidden rounded-full px-4 text-xs font-semibold shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex"
            )}
            aria-label="View Resume"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <Icons.post className="mr-1.5 h-3.5 w-3.5" />
            Resume
          </Link>
          <ModeToggle />
        </div>
      </NavbarShell>
      <main className="container flex-1">{children}</main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
