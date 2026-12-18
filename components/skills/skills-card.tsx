import { AnimatedSection } from "@/components/common/animated-section";
import Rating from "@/components/skills/rating";
import { SkillCardItem } from "@/components/skills/skill-card-item";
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
          <SkillCardItem>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground">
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
          </SkillCardItem>
        </AnimatedSection>
      ))}
    </div>
  );
}
