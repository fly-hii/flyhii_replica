"use client";

import Link from "next/link";
import type { ServiceDetail } from "@/content/services";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SiteIcon } from "@/components/ui/SiteIcon";

interface ServiceHeroProps {
  service: ServiceDetail;
}

export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section
      aria-labelledby="service-hero-heading"
      className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <Breadcrumb
          tone="light"
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: service.href },
          ]}
        />

        <div className="mt-6 max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-control bg-white/10 text-blue-300">
              <SiteIcon name={service.icon} className="h-5 w-5" />
            </span>
            <span className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              {service.hero.eyebrow}
            </span>
            {service.badge && (
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                {service.badge}
              </span>
            )}
          </div>

          <h1
            id="service-hero-heading"
            className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {service.hero.headline}
          </h1>

          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            {service.hero.subheading}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#service-inquiry-form"
              className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {service.hero.primaryCtaLabel}
            </a>
            <Link
              href={service.hero.secondaryCtaHref}
              className="inline-flex items-center justify-center rounded-control border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {service.hero.secondaryCtaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
