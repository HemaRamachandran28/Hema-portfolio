import { BarChart3, BrainCircuit, Wrench } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Card, Badge } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillCategories } from "@/lib/data";

const icons = [BarChart3, BrainCircuit, Wrench];

export function Skills() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="02 · Toolkit"
            title="Skills"
            description="The stack behind the analysis — from spreadsheets to vector databases."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={category.title} delay={i * 0.08}>
                <Card className="h-full p-6 transition-colors hover:border-primary/40">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {category.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        tone="default"
                        className="transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
