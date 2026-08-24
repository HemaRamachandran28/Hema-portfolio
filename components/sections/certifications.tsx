import { BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section className="border-b border-border-soft bg-surface/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="09 · Certifications"
            title="Certifications"
            description="Continuous, self-directed learning across data science and programming fundamentals."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.05}>
              <Card className="flex h-full items-start gap-3 p-5 transition-colors hover:border-primary/40">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                <div>
                  <p className="text-sm font-medium leading-snug text-text-primary">
                    {cert.name}
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    {cert.issuer}
                    {cert.note ? ` · ${cert.note}` : ""}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
