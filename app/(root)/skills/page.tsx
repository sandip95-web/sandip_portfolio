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
      title: "QA & Automation",
      subtitle:
        "Manual testing, test documentation, Playwright automation, API testing, and JMeter load testing.",
      items: qaSkills,
    },
    {
      title: "Backend Development",
      subtitle:
        "Production APIs, relational & NoSQL databases, caching, and scalable Node.js / TypeScript systems.",
      items: backendSkills,
    },
    {
      title: "Tools & Workflow",
      subtitle:
        "Version control, CI/CD workflows, containerization, and frontend integration.",
      items: toolsSkills,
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
      value: "qa",
      label: "QA & Automation",
      count: qaSkills.length,
      content: <SkillsCard skills={qaSkills} />,
    },
    {
      value: "backend",
      label: "Backend Development",
      count: backendSkills.length,
      content: <SkillsCard skills={backendSkills} />,
    },
    {
      value: "tools",
      label: "Tools & Workflow",
      count: toolsSkills.length,
      content: <SkillsCard skills={toolsSkills} />,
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
