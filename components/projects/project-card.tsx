import { ArrowUpRight, CheckCircle2, Server } from "lucide-react";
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
      <TiltCard className="group rounded-2xl">
        <article
          data-cursor="view"
          className={cn(
            "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all duration-300",
            isQA
              ? "border-emerald-500/25 hover:border-emerald-500/60 hover:shadow-[0_16px_40px_-14px_rgba(16,185,129,0.22)]"
              : "border-border/80 hover:border-primary/50 hover:shadow-[0_16px_40px_-14px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_16px_40px_-14px_rgba(56,189,248,0.16)]"
          )}
        >
          {/* Ambient top beam */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] overflow-hidden"
          >
            <span
              className={cn(
                "card-beam block h-full w-1/3",
                isQA
                  ? "bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
                  : "bg-gradient-to-r from-transparent via-primary to-transparent"
              )}
            />
          </span>

          {/* Diagonal sheen sweep on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full dark:via-white/[0.06]"
          />

          {/* Framed Showcase Window */}
          <div className="relative flex h-44 w-full shrink-0 flex-col overflow-hidden border-b border-border/60 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-100 dark:via-white dark:to-slate-200/95">
            {/* Subtle mini browser bar */}
            <div className="relative z-10 flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-3.5 py-2 backdrop-blur-sm">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>

              <div className="flex items-center gap-1.5">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.companyName} source on GitHub`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-all hover:scale-105 hover:border-slate-400 hover:text-slate-900"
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
                    className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-all hover:scale-105 hover:border-slate-400 hover:text-slate-900"
                  >
                    <Icons.externalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Logo Stage */}
            <div className="relative flex flex-1 items-center justify-center p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(15,23,42,0.12) 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              />
              <Image
                className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-110"
                src={project.companyLogoImg}
                alt={project.companyName}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>

          {/* Card Body */}
          <div className="relative flex flex-1 flex-col p-5 pt-6">
            {/* Overlapping Category Pill */}
            <span
              className={cn(
                "absolute -top-3.5 left-5 inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-semibold shadow-sm",
                isQA
                  ? "border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/90 dark:text-emerald-300"
                  : "border-border bg-card text-foreground"
              )}
            >
              {isQA ? (
                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
              ) : (
                <Server className="h-3 w-3 text-primary" />
              )}
              {isQA ? "QA & Automation" : "Backend Systems"}
            </span>

            <Link
              href={`/projects/${project.id}`}
              className="mt-0.5 focus:outline-none"
            >
              <h3 className="line-clamp-1 text-base font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                {project.companyName}
              </h3>
            </Link>

            <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {project.shortDescription}
            </p>

            {/* Max 3 Tech Badges + Optional +N */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-lg border border-border/70 bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-foreground/85 transition-colors group-hover:border-primary/30 group-hover:bg-primary/[0.06]"
                >
                  {tech}
                </span>
              ))}
              {extraTechCount > 0 && (
                <span className="inline-flex items-center rounded-lg bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  +{extraTechCount}
                </span>
              )}
            </div>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
              <Link
                href={`/projects/${project.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
              >
                <span>Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <span className="rounded-md bg-muted/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {project.type}
              </span>
            </div>
          </div>
        </article>
      </TiltCard>
    </ScrollRevealCard>
  );
}
