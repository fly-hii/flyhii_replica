import type { SolutionDetail } from "@/content/solutions/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SolutionHowItWorksProps {
  solution: SolutionDetail;
}

export function SolutionHowItWorks({ solution }: SolutionHowItWorksProps) {
  const { howItWorks } = solution;

  return (
    <section
      id="solution-how-it-works"
      aria-labelledby="solution-how-heading"
      className="bg-surface py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="solution-how-heading"
          eyebrow="Architecture"
          heading={howItWorks.heading}
          subtitle={howItWorks.subtitle}
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {howItWorks.steps.map((step) => (
            <li key={step.stepNumber} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface-muted/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-accent">
                  {step.stepNumber}
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
