import type { SolutionDetail } from "@/content/solutions/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SolutionUseCasesProps {
  solution: SolutionDetail;
}

export function SolutionUseCases({ solution }: SolutionUseCasesProps) {
  const { useCases } = solution;

  return (
    <section
      aria-labelledby="solution-usecases-heading"
      className="bg-surface py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="solution-usecases-heading"
          eyebrow="Applications"
          heading={useCases.heading}
          subtitle={useCases.subtitle}
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {useCases.items.map((item) => (
            <li key={item.id} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                <h3 className="font-heading text-lg font-bold text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  <span className="font-semibold text-primary">Workflow: </span>
                  {item.scenario}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  <span className="font-semibold text-primary">Outcome: </span>
                  {item.outcome}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
