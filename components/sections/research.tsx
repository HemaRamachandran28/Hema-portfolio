import { GraduationCap, ScrollText } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Card, Badge } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { research } from "@/lib/data";

export function Research() {
  return (
    <section id="research" className="border-b border-border-soft bg-surface/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="07 · Research"
            title="Published Work"
            description="Applied research on secure, adaptive systems for healthcare data transmission."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="flex flex-col gap-6 p-7 sm:flex-row sm:items-start sm:p-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-secondary/25 to-accent/20">
              <ScrollText className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">{research.venue}</Badge>
                <Badge tone="default">{research.format}</Badge>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-text-primary">
                {research.title}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wide text-text-secondary">
                {research.shortName}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {research.focus}
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-text-secondary">
                <GraduationCap className="h-4 w-4 text-accent" />
                Authored applied research, presented at IEEE CHANDICON 2026
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
