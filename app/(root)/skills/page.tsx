import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import SkillsCard from "@/components/skills/skills-card";
import { ResponsiveTabs, TabItem } from "@/components/ui/responsive-tabs";
import { pagesConfig } from "@/config/pages";
import { skills, skillsInterface } from "@/config/skills";

export const metadata: Metadata = {
  title: pagesConfig.skills.metadata.title,
  description: pagesConfig.skills.metadata.description,
};

function GroupedSkillsView({
  qaSkills,
  backendSkills,
  toolsSkills,
}: {
  qaSkills: skillsInterface[];
  backendSkills: skillsInterface[];
  toolsSkills: skillsInterface[];
}) {
  const groups = [
    {
      title: "Backend Development",
      subtitle:
        "Production REST APIs, authentication/RBAC, Stripe integration, Redis caching, and MongoDB/PostgreSQL systems.",
      items: backendSkills,
    },
    {
      title: "Frontend, CI/CD & Tools",
      subtitle:
        "React.js & Next.js interfaces, GitHub Actions CI/CD, Docker, and Git workflows.",
      items: toolsSkills,
    },
    {
      title: "QA & Automation",
      subtitle:
        "Manual & exploratory testing, Zephyr/Jira, Postman API testing, Playwright, Cypress, and JMeter load testing.",
      items: qaSkills,
    },
  ];

  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.title} className="space-y-4">
          <div className="mx-auto max-w-5xl border-b border-border/60 pb-2">
            <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
              {group.title}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {group.subtitle}
            </p>
          </div>
          <SkillsCard skills={group.items} />
        </section>
      ))}
    </div>
  );
}

export default function SkillsPage() {
  const qaSkills = skills.filter((s) => s.category === "QA & Automation");
  const backendSkills = skills.filter(
    (s) => s.category === "Backend Development"
  );
  const toolsSkills = skills.filter((s) => s.category === "Tools & Workflow");

  const tabItems: TabItem[] = [
    {
      value: "all",
      label: "All Groups",
      count: skills.length,
      content: (
        <GroupedSkillsView
          qaSkills={qaSkills}
          backendSkills={backendSkills}
          toolsSkills={toolsSkills}
        />
      ),
    },
    {
      value: "backend",
      label: "Backend Development",
      count: backendSkills.length,
      content: <SkillsCard skills={backendSkills} />,
    },
    {
      value: "tools",
      label: "Frontend & CI/CD",
      count: toolsSkills.length,
      content: <SkillsCard skills={toolsSkills} />,
    },
    {
      value: "qa",
      label: "QA & Automation",
      count: qaSkills.length,
      content: <SkillsCard skills={qaSkills} />,
    },
  ];

  return (
    <PageContainer
      title={pagesConfig.skills.title}
      description={pagesConfig.skills.description}
    >
      <ResponsiveTabs items={tabItems} defaultValue="all" />
    </PageContainer>
  );
}
