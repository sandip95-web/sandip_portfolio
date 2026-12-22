"use client";

import React, { useState } from "react";

import { AnimatedSection } from "@/components/common/animated-section";
import ProjectCard from "@/components/projects/project-card";
import { ProjectInterface } from "@/config/projects";
import { cn } from "@/lib/utils";

interface FeaturedProjectTabsProps {
  projects: ProjectInterface[];
}

export default function FeaturedProjectTabs({
  projects,
}: FeaturedProjectTabsProps) {
  const [filter, setFilter] = useState<"all" | "qa" | "backend">("all");

  const filteredProjects = projects.filter((p) => {
    if (filter === "qa") return p.category.includes("QA & Testing");
    if (filter === "backend") return p.category.includes("Backend");
    return true;
  });

  const qaCount = projects.filter((p) =>
    p.category.includes("QA & Testing")
  ).length;
  const backendCount = projects.filter((p) =>
    p.category.includes("Backend")
  ).length;

  return (
    <div className="w-full space-y-6">
      {/* Category Filter Pills */}
      <div className="flex justify-center">
        <div className="inline-flex flex-wrap justify-center gap-1 rounded-xl border border-border/80 bg-background/90 p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
              filter === "all"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            All ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("backend")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
              filter === "backend"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Backend &amp; Full-Stack ({backendCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("qa")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
              filter === "qa"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            QA &amp; Automation ({qaCount})
          </button>
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-stretch gap-5 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <AnimatedSection
            key={project.id}
            delay={0.05 * index}
            direction="up"
            className="h-full w-full min-w-0"
          >
            <ProjectCard project={project} />
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
