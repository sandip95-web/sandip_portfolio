"use client";

import { Icons } from "@/components/common/icons";

const MARQUEE_TECH = [
  { name: "Node.js", icon: Icons.nodejs },
  { name: "TypeScript", icon: Icons.typescript },
  { name: "Express.js", icon: Icons.express },
  { name: "NestJS", icon: Icons.nestjs },
  { name: "MongoDB", icon: Icons.mongodb },
  { name: "PostgreSQL", icon: Icons.postgresql },
  { name: "Redis", icon: Icons.redis },
  { name: "React", icon: Icons.react },
  { name: "Next.js", icon: Icons.nextjs },
  { name: "Stripe", icon: Icons.billing },
  { name: "Playwright", icon: Icons.playwright },
  { name: "Postman", icon: Icons.postman },
  { name: "Apache JMeter", icon: Icons.jmeter },
  { name: "Jira", icon: Icons.jira },
  { name: "Docker", icon: Icons.docker },
  { name: "GitHub Actions", icon: Icons.gitBranch },
  { name: "Git", icon: Icons.git },
];

export function TechMarquee() {
  return (
    <section
      aria-label="Core technologies"
      className="my-4 w-full overflow-hidden py-4"
    >
      <div className="group relative mx-auto max-w-5xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-3 py-1 group-hover:[animation-play-state:paused]">
          {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={`${tech.name}-${index}`}
                className="flex shrink-0 items-center gap-2 rounded-lg border border-border/70 bg-card/80 px-3.5 py-2 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Icon className="h-4 w-4 shrink-0 text-primary" />
                <span>{tech.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
