import type { ServiceDetail } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ServiceDeliverablesProps {
  service: ServiceDetail;
}

export function ServiceDeliverables({ service }: ServiceDeliverablesProps) {
  const { deliverables } = service;

  return (
    <section
      aria-labelledby="service-deliverables-heading"
      className="bg-surface-muted py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="service-deliverables-heading"
          eyebrow="Deliverables"
          heading={deliverables.heading}
          subtitle={deliverables.subtitle}
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.items.map((item, idx) => (
            <li key={item.id} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-control bg-accent-soft font-heading text-xs font-bold text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
