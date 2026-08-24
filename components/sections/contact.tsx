import { Mail } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/lib/data";

const links = [
  {
    label: "Email",
    value: "hemaaramachandran@gmail.com",
    href: "mailto:hemaaramachandran@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/hema-ramachandran-1119b5279/",
    icon: null,
  },
  {
    label: "GitHub",
    value: "View repositories",
    href: contact.github,
    icon: null,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="border-b border-border-soft bg-surface/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="10 · Contact"
            title="Let's build something intelligent."
            description="Have a dataset, a problem, or a rough idea? I'd like to hear about it."
            align="center"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {links.map((link, i) => {
            const Icon = link.icon;

            return (
              <Reveal key={link.label} delay={i * 0.07}>
                <a
                  href={link.href}
                  target={link.label === "Email" ? "_self" : "_blank"}
                  rel={
                    link.label === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="flex h-full flex-col items-center gap-3 rounded-2xl border border-border-soft bg-card/70 p-6 transition-colors hover:border-primary/40 hover:bg-card"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                    {Icon ? (
                      <Icon className="h-5 w-5 text-primary" />
                    ) : (
                      <span className="text-xs font-bold text-primary">
                        {link.label === "GitHub" ? "GH" : "in"}
                      </span>
                    )}
                  </span>

                  <span className="text-sm font-medium text-text-primary">
                    {link.label}
                  </span>

                  <span className="text-xs text-text-secondary">
                    {link.value}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}