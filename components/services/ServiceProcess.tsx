import type { ServiceDetail } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ServiceProcessProps {
  service: ServiceDetail;
}

export function ServiceProcess({ service }: ServiceProcessProps) {
  const { process } = service;

  return (
    <section aria-labelledby="service-process-heading" className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="service-process-heading"
          eyebrow="Process"
          heading={process.heading}
          subtitle={process.subtitle}
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step) => (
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
