import Link from "next/link";
import type { ServiceDetail } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NavIcon } from "@/components/ui/NavIcon";

interface ServiceRelatedProductsProps {
  service: ServiceDetail;
}

export function ServiceRelatedProducts({ service }: ServiceRelatedProductsProps) {
  const { relatedSolutions } = service;

  return (
    <section
      aria-labelledby="service-related-heading"
      className="bg-surface py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="service-related-heading"
          eyebrow="Related Capabilities"
          heading={relatedSolutions.heading}
          subtitle={relatedSolutions.subtitle}
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {relatedSolutions.items.map((item) => (
            <li key={item.href} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card transition-all hover:border-accent hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <NavIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-primary group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
                <span className="mt-5 inline-flex items-center text-sm font-semibold text-accent">
                  View Solution →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
