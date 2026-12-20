import { ArrowRight, CheckCircle2, Server } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { ScrollRevealCard } from "@/components/common/scroll-reveal-card";
import { TiltCard } from "@/components/projects/tilt-card";
import { ProjectInterface } from "@/config/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const isQA = project.category.includes("QA & Testing");
  const visibleTech = project.techStack.slice(0, 3);
  const extraTechCount = Math.max(0, project.techStack.length - 3);

  return (
    <ScrollRevealCard className="h-full w-full">
      <TiltCard className="group rounded-2xl rounded-tr-[34px]">
        <article
          data-cursor="view"
          className="relative flex h-full flex-col overflow-hidden rounded-2xl rounded-tr-[34px] border border-border/80 bg-card text-card-foreground shadow-sm transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-xl"
        >
          {/* Top gradient accent bar revealed on hover */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100",
              isQA
                ? "bg-gradient-to-r from-emerald-500/0 via-emerald-500 to-emerald-500/0"
                : "bg-gradient-to-r from-primary/0 via-primary to-primary/0"
            )}
          />

          {/* Ambient travelling light beam along top edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] overflow-hidden"
          >
            <span
              className={cn(
                "card-beam block h-full w-1/3",
                isQA
                  ? "bg-gradient-to-r from-transparent via-emerald-500/80 to-transparent"
                  : "bg-gradient-to-r from-transparent via-primary/70 to-transparent"
              )}
            />
          </span>

          {/* Subtle diagonal sheen sweep on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full dark:via-white/[0.06]"
          />

          {/* Framed Preview Header */}
          <div className="relative flex h-40 w-full shrink-0 items-center justify-center overflow-hidden border-b border-border/60 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4 dark:from-slate-100 dark:via-white dark:to-slate-200/95">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  "radial-gradient(hsl(var(--foreground) / 0.12) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
            />
            <Image
              className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-110"
              src={project.companyLogoImg}
              alt={project.companyName}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Quick External Links */}
            <div className="absolute right-4 top-3 flex items-center gap-1.5">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.companyName} source on GitHub`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border/80 bg-background/90 text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-primary/40 hover:text-foreground"
                >
                  <Icons.gitHub className="h-3.5 w-3.5" />
                </a>
              )}
              {project.websiteLink && (
                <a
                  href={project.websiteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.companyName} live site`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border/80 bg-background/90 text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-primary/40 hover:text-foreground"
                >
                  <Icons.externalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Card Body with overlapping category pill */}
          <div className="relative flex flex-1 flex-col p-4 pt-5">
            <span
              className={cn(
                "absolute -top-3.5 left-4 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shadow-sm backdrop-blur-md transition-transform duration-200 group-hover:scale-[1.03]",
                isQA
                  ? "border-emerald-500/35 bg-card text-emerald-700 dark:text-emerald-400"
                  : "border-border bg-card text-foreground/90"
              )}
            >
              {isQA ? (
                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
              ) : (
                <Server className="h-3 w-3 text-primary" />
              )}
              {isQA ? "QA & Automation" : "Backend"}
            </span>

            <Link
              href={`/projects/${project.id}`}
              className="mt-1 focus:outline-none"
            >
              <h3 className="line-clamp-1 text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                {project.companyName}
              </h3>
            </Link>

            <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {project.shortDescription}
            </p>

            {/* Max 3 Tech Badges + Optional +N */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-md border border-border/70 bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground/80 transition-colors group-hover:border-primary/25 group-hover:bg-primary/[0.06]"
                >
                  {tech}
                </span>
              ))}
              {extraTechCount > 0 && (
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  +{extraTechCount}
                </span>
              )}
            </div>

            {/* Clean Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
              <Link
                href={`/projects/${project.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
              </Link>
              <span className="text-[11px] font-medium text-muted-foreground">
                {project.type}
              </span>
            </div>
          </div>
        </article>
      </TiltCard>
    </ScrollRevealCard>
  );
}
