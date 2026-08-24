import {
  FileStack,
  Scissors,
  Sparkles,
  Database,
  Search,
  Bot,
  MessageSquareText,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ragPipeline } from "@/lib/data";

const icons = [FileStack, Scissors, Sparkles, Database, Search, Bot, MessageSquareText];

export function AiLab() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="06 · AI Lab"
            title="How the RAG pipeline works"
            description="Every document answer is grounded: nothing gets generated without first being retrieved."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass grid grid-cols-2 gap-4 rounded-2xl border border-border-soft p-6 sm:grid-cols-4 lg:grid-cols-7 lg:gap-2">
            {ragPipeline.map((node, i) => {
              const Icon = icons[i];
              return (
                <div key={node.label} className="flex items-center">
                  <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-border-soft bg-card/70 p-4 text-center">
                    <div
                      className="flow-node-active flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/25 to-accent/20"
                      style={{ animationDelay: `${i * 0.3}s` }}
                    >
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <div className="font-mono text-[11px] font-medium leading-tight text-text-primary">
                      {node.label}
                    </div>
                    <div className="text-[10px] leading-snug text-text-secondary">
                      {node.note}
                    </div>
                  </div>
                  {i < ragPipeline.length - 1 && (
                    <ArrowRight className="mx-1 hidden h-4 w-4 shrink-0 text-primary/50 lg:block" />
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border-soft bg-surface/60 p-5">
              <h3 className="font-display text-sm font-semibold text-text-primary">
                Semantic search
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Instead of matching exact keywords, each document chunk is
                converted into a dense vector that captures its meaning.
                A query is embedded the same way, so the retriever finds
                passages that are conceptually related — even if they don&apos;t
                share a single word with the question.
              </p>
            </div>
            <div className="rounded-xl border border-border-soft bg-surface/60 p-5">
              <h3 className="font-display text-sm font-semibold text-text-primary">
                Vector databases
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                ChromaDB and FAISS index those vectors for fast nearest-neighbor
                lookup, so retrieving the top-k most relevant chunks stays fast
                even as the document set grows — keeping every answer grounded
                in retrieved evidence rather than the model&apos;s memory alone.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
