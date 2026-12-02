import type { SolutionDetail } from "@/content/solutions/types";

interface SolutionProblemSolutionResultProps {
  solution: SolutionDetail;
}

export function SolutionProblemSolutionResult({
  solution,
}: SolutionProblemSolutionResultProps) {
  const { problem, solution: solutionBlock, result } = solution.problemSolutionResult;

  return (
    <section
      aria-labelledby="psr-heading"
      className="bg-surface py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
            Operational Rationale
          </p>
          <h2
            id="psr-heading"
            className="mt-2 font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl"
          >
            From Bottleneck to Structured Outcomes
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <article className="flex flex-col rounded-card border border-surface-border bg-surface-muted/70 p-6">
            <span className="inline-flex w-fit rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-800">
              Problem
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-primary">
              {problem.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {problem.description}
            </p>
          </article>

          <article className="flex flex-col rounded-card border border-accent/30 bg-accent-soft/40 p-6">
            <span className="inline-flex w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
              Solution
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-primary">
              {solutionBlock.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {solutionBlock.description}
            </p>
          </article>

          <article className="flex flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
            <span className="inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              Expected Outcome
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-primary">
              {result.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {result.description}
            </p>

            {result.benchmark && (
              <div className="mt-5 rounded-control border border-surface-border bg-surface-muted p-4 text-xs">
                <p className="font-semibold text-primary">
                  {result.benchmark.value}
                </p>
                <p className="mt-1 font-medium text-accent">
                  {result.benchmark.environmentNote}
                </p>
                <p className="mt-1.5 leading-relaxed text-ink-muted">
                  Methodology: {result.benchmark.methodologyNote}
                </p>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
