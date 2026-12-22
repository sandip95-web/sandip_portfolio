import { Metadata } from "next";

import { AnimatedSection } from "@/components/common/animated-section";
import PageContainer from "@/components/common/page-container";
import ProjectCard from "@/components/projects/project-card";
import { ResponsiveTabs, TabItem } from "@/components/ui/responsive-tabs";
import { pagesConfig } from "@/config/pages";
import { Projects } from "@/config/projects";

export const metadata: Metadata = {
  title: pagesConfig.projects.metadata.title,
  description: pagesConfig.projects.metadata.description,
};

const renderContent = (tabVal: string) => {
  let projectArr = Projects;
  if (tabVal === "qa") {
    projectArr = projectArr.filter((val) =>
      val.category.includes("QA & Testing")
    );
  } else if (tabVal === "backend") {
    projectArr = projectArr.filter((val) =>
      val.category.includes("Backend")
    );
  }

  return (
    <div className="mx-auto my-6 grid max-w-6xl grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projectArr.map((project, index) => (
        <AnimatedSection
          key={project.id}
          delay={0.05 * index}
          variant="fadeUp"
          className="h-full"
        >
          <ProjectCard project={project} />
        </AnimatedSection>
      ))}
    </div>
  );
};

export default function ProjectsPage() {
  const qaCount = Projects.filter((p) =>
    p.category.includes("QA & Testing")
  ).length;
  const backendCount = Projects.filter((p) =>
    p.category.includes("Backend")
  ).length;

  const tabItems: TabItem[] = [
    {
      value: "all",
      label: "All Projects",
      count: Projects.length,
      content: renderContent("all"),
    },
    {
      value: "backend",
      label: "Backend & Full-Stack",
      count: backendCount,
      content: renderContent("backend"),
    },
    {
      value: "qa",
      label: "QA & Automation",
      count: qaCount,
      content: renderContent("qa"),
    },
  ];

  return (
    <PageContainer
      title={pagesConfig.projects.title}
      description={pagesConfig.projects.description}
    >
      <ResponsiveTabs items={tabItems} defaultValue="all" />
    </PageContainer>
  );
}
