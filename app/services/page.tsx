import type { Metadata } from "next";
import Link from "next/link";
import {
  serviceDetails,
  servicesDirectoryContent,
} from "@/content/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { ServiceOverviewCtaBand } from "@/components/services/ServiceOverviewCtaBand";

export const metadata: Metadata = buildPageMetadata({
  title: servicesDirectoryContent.seo.title,
  description: servicesDirectoryContent.seo.description,
  path: "/services",
  section: "Services",
});

export default function ServicesOverviewPage() {
  const { overviewHero } = servicesDirectoryContent;

  return (
    <>
      <section
        aria-labelledby="services-overview-heading"
        className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]}
          />
          <div className="mt-6 max-w-3xl space-y-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              {overviewHero.eyebrow}
            </p>
            <h1
              id="services-overview-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {overviewHero.heading}
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {overviewHero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {overviewHero.primaryCtaLabel}
              </Link>
              <Link
                href={overviewHero.secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-control border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {overviewHero.secondaryCtaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="all-services-grid-heading"
        className="bg-surface py-16 lg:py-24"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2
              id="all-services-grid-heading"
              className="font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              {servicesDirectoryContent.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {servicesDirectoryContent.subtitle}
            </p>
          </div>

          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceDetails.map((service) => (
              <li key={service.id} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card transition-shadow hover:shadow-panel">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-control bg-accent-soft text-accent">
                      <SiteIcon name={service.icon} className="h-5 w-5" />
                    </span>
                    {service.badge && (
                      <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>

                  <div className="mt-5 border-t border-surface-border pt-4">
                    <Link
                      href={service.href}
                      className="inline-flex items-center text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                    >
                      {servicesDirectoryContent.cardCtaLabel}
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceOverviewCtaBand />
    </>
  );
}
