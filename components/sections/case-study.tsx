import { ArrowDown } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { caseStudyFlow, caseStudyCards } from "@/lib/data";

export function CaseStudy() {
  return (
    <section className="border-b border-border-soft bg-surface/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="05 · Case Study"
            title="Commodity Price Intelligence"
            description="From raw price feeds to a Power BI dashboard stakeholders check every morning."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mb-12 flex flex-col items-center gap-1">
            {caseStudyFlow.map((step, i) => (
              <div key={step} className="flex flex-col items-center">
                <div className="rounded-full border border-primary/30 bg-primary/10 px-5 py-2 font-mono text-xs text-primary sm:text-sm">
                  {step}
                </div>
                {i < caseStudyFlow.length - 1 && (
                  <ArrowDown className="my-1 h-4 w-4 text-text-secondary/50" />
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {caseStudyCards.map((card, i) => (
            <Reveal key={card.label} delay={i * 0.07}>
              <Card className="p-5">
                <div className="text-xs text-text-secondary">{card.label}</div>
                <div className="mt-2 font-display text-2xl font-semibold text-text-primary">
                  {card.value}
                </div>
                <div className="mt-1 text-[11px] text-text-secondary/80">
                  {card.note}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
