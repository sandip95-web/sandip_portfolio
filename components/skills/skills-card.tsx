import { AnimatedSection } from "@/components/common/animated-section";
import Rating from "@/components/skills/rating";
import { skillsInterface } from "@/config/skills";

interface SkillsCardProps {
  skills: skillsInterface[];
}

export default function SkillsCard({ skills }: SkillsCardProps) {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill, index) => (
        <AnimatedSection
          key={skill.name}
          delay={Math.min(index * 0.04, 0.24)}
          variant="scaleIn"
          className="h-full"
        >
          <div className="group flex h-full flex-col justify-between rounded-xl border border-border/80 bg-card p-4 text-card-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/[0.02] hover:shadow-md">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
                <skill.icon size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                  {skill.name}
                </h3>
                <div className="mt-1">
                  <AnimatedSection
                    variant="fadeIn"
                    delay={Math.min(index * 0.04 + 0.08, 0.32)}
                  >
                    <Rating stars={skill.rating} />
                  </AnimatedSection>
                </div>
              </div>
            </div>

            {skill.description && (
              <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {skill.description}
              </p>
            )}
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
}
