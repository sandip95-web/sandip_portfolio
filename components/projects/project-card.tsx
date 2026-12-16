import { ArrowRight, CheckCircle2, Server } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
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
    <TiltCard className="group">
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border/80 bg-card text-card-foreground shadow-sm transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-lg">
      {/* Compact Preview Header */}
      <div className="relative flex h-36 w-full shrink-0 items-center justify-center overflow-hidden border-b border-border/60 bg-muted/35 p-4">
        <Image
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          src={project.companyLogoImg}
          alt={project.companyName}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Category Badge: visually distinguishes QA vs Backend */}
        <span
          className={cn(
            "absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm",
            isQA
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
              : "border-border/80 bg-background/90 text-foreground/85"
          )}
        >
          {isQA ? (
            <CheckCircle2 className="h-3 w-3" />
          ) : (
            <Server className="h-3 w-3" />
          )}
          {isQA ? "QA & Automation" : "Backend"}
        </span>

        {/* Quick External Links */}
        <div className="absolute right-3 top-3 flex items-center gap-1.5">
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.companyName} source on GitHub`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border/80 bg-background/90 text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-foreground"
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
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border/80 bg-background/90 text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Icons.externalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/projects/${project.id}`}
          className="focus:outline-none"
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
              className="inline-flex items-center rounded-md border border-border/70 bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground/80"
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
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <span className="text-[11px] font-medium text-muted-foreground">
            {project.type}
          </span>
        </div>
        </div>
      </article>
    </TiltCard>
  );
}
