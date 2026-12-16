"use client";

import React, { useState } from "react";

import SkillsCard from "@/components/skills/skills-card";
import { featuredSkills, skills, skillsInterface } from "@/config/skills";
import { cn } from "@/lib/utils";

export default function FeaturedSkillTabs() {
  const [activeTab, setActiveTab] = useState<
    "featured" | "qa" | "backend" | "tools"
  >("featured");

  const qaSkills = skills.filter((s) => s.category === "QA & Automation");
  const backendSkills = skills.filter(
    (s) => s.category === "Backend Development"
  );
  const toolsSkills = skills.filter((s) => s.category === "Tools & Workflow");

  let displayedSkills: skillsInterface[] = featuredSkills;
  if (activeTab === "qa") {
    displayedSkills = qaSkills;
  } else if (activeTab === "backend") {
    displayedSkills = backendSkills;
  } else if (activeTab === "tools") {
    displayedSkills = toolsSkills;
  }

  return (
    <div className="w-full space-y-6">
      {/* Category Filter Pills */}
      <div className="flex justify-center">
        <div className="inline-flex flex-wrap justify-center gap-1 rounded-xl border border-border/80 bg-muted/60 p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab("featured")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
              activeTab === "featured"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Core Highlights
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("qa")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
              activeTab === "qa"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            QA &amp; Automation ({qaSkills.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("backend")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
              activeTab === "backend"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Backend ({backendSkills.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("tools")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
              activeTab === "tools"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Tools &amp; Workflow ({toolsSkills.length})
          </button>
        </div>
      </div>

      {/* Skills Grid */}
      <SkillsCard skills={displayedSkills} />
    </div>
  );
}
