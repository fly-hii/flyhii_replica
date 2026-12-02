import type { ServiceDetail } from "@/content/services";
import { SiteIcon } from "@/components/ui/SiteIcon";

interface ServiceOverviewProps {
  service: ServiceDetail;
}

export function ServiceOverview({ service }: ServiceOverviewProps) {
  const { overview } = service;

  return (
    <section
      aria-labelledby="service-overview-heading"
      className="bg-surface py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
              Overview
            </p>
            <h2
              id="service-overview-heading"
              className="font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              {overview.heading}
            </h2>
            {overview.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="rounded-card border border-surface-border bg-surface-muted p-6 lg:col-span-5">
            <h3 className="font-heading text-base font-bold text-primary">
              {overview.idealForHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {overview.idealFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                  <SiteIcon
                    name="check-badge"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
