import { Briefcase, MapPin, CalendarDays } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="08 · Experience"
            title="Experience"
            description="Where the analysis has been put to work so far."
          />
        </Reveal>

        <div className="relative max-w-2xl border-l border-border-soft pl-8">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.08} className="relative mb-8 last:mb-0">
              <span className="absolute -left-[2.35rem] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-primary" />
              <Card className="p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Briefcase className="h-4 w-4 text-primary" />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-text-primary">
                  {job.role}
                </h3>
                <p className="text-sm font-medium text-primary">{job.company}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" /> {job.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {job.description}
                </p>
              </Card>
            </Reveal>
          ))}

          <Reveal delay={experience.length * 0.08} className="relative">
            <span className="absolute -left-[2.35rem] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-card" />
            <div className="rounded-2xl border border-dashed border-border-soft p-6 text-sm text-text-secondary">
              Next role — open to internships and entry-level opportunities in
              data analytics and AI engineering.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
