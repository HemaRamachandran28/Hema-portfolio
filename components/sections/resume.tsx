import { Download, FileText } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function Resume() {
  return (
    <section id="resume" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-2xl border border-border-soft p-10 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/25 to-secondary/25">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-3xl">
              Want the complete profile?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
              Every project, skill, and credential on this page, laid out in a
              single one-page resume.
            </p>
            <div className="mt-7">
              <a href="/resume.pdf" 
              download="Hema_Ramachandran_Resume.pdf">
                <Button variant="primary">
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </Button>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
