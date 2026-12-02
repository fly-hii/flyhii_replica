import Link from "next/link";
import { servicesContent } from "@/content/home/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";

export function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="services-heading"
          eyebrow={servicesContent.eyebrow}
          heading={servicesContent.heading}
          subtitle={servicesContent.subtitle}
        />

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesContent.items.map((service) => (
            <li key={service.id} className="h-full min-w-0">
              <article className="relative flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card transition-shadow hover:shadow-panel">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <SiteIcon name={service.icon} className="h-5 w-5" />
                  </span>
                  {service.badge && (
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {service.description}
                </p>

                <div className="mt-6 pt-2">
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    {servicesContent.cardCtaLabel}
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
