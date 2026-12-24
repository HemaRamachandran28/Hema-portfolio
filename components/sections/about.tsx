import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutHighlights } from "@/lib/data";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-border-soft bg-surface/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="01 · Profile"
            title="About"
            description="A quick read on who's behind the dashboard."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          {/* Profile Photo */}
          <Reveal delay={0.05}>
            <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-full border border-primary/30 bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/10 p-2 shadow-[0_0_35px_rgba(79,140,255,0.15)] lg:mx-0">
              <div className="relative h-full w-full overflow-hidden rounded-full border border-border-soft bg-card">
                <Image
                  src="/profile.jpg"
                  alt="Hema Ramachandran"
                  fill
                  priority
                  sizes="256px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          {/* About Information */}
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-text-secondary">
              I&apos;m an AI &amp; Data Science undergraduate who likes working
              close to the data — cleaning it, querying it, visualizing it,
              and eventually teaching systems to reason over it. My toolkit
              spans SQL and Power BI for analytics, Python and Scikit-learn
              for machine learning, and LangChain-based RAG pipelines for
              building applications on top of large language models.
              Alongside project work, I&apos;ve co-authored applied research
              and I care about explaining technical decisions clearly to both
              engineers and non-technical stakeholders.
            </p>

            <ul className="mt-6 space-y-3">
              {aboutHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-text-secondary"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}