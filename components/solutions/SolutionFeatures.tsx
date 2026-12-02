import type { SolutionDetail } from "@/content/solutions/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";

interface SolutionFeaturesProps {
  solution: SolutionDetail;
}

export function SolutionFeatures({ solution }: SolutionFeaturesProps) {
  const { features } = solution;

  return (
    <section
      aria-labelledby="solution-features-heading"
      className="bg-surface-muted py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="solution-features-heading"
          eyebrow="Capabilities"
          heading={features.heading}
          subtitle={features.subtitle}
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {features.items.map((feature) => (
            <li key={feature.id} className="h-full">
              <article className="flex h-full items-start gap-4 rounded-card border border-surface-border bg-surface p-6 shadow-card">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <SiteIcon name="check-badge" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {feature.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
