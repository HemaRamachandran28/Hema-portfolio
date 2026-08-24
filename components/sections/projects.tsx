"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Card, Badge } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="04 · Work"
            title="Featured Projects"
            description="Four projects spanning analytics engineering, retrieval-augmented generation, applied security research, and automation."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.06}>
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }} className="h-full">
                <Card className="flex h-full flex-col p-6 transition-colors hover:border-primary/40">
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} tone="primary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-5 space-y-3 border-t border-border-soft pt-4 text-sm">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        Problem
                      </span>
                      <p className="mt-1 text-text-secondary">{project.problem}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        Approach
                      </span>
                      <p className="mt-1 text-text-secondary">{project.approach}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        Result
                      </span>
                      <p className="mt-1 text-text-secondary">{project.result}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-soft px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        <span className="text-xs font-bold">GH</span>
                        GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-primary to-secondary px-3.5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Demo
                      </a>
                    )}
                  </div>
                </Card>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
