"use client";

import Link from "next/link";
import { servicesDirectoryContent } from "@/content/services";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function ServiceOverviewCtaBand() {
  const { bottomCta } = servicesDirectoryContent;
  const { openDemoModal } = useDemoModal();

  return (
    <section
      aria-labelledby="services-bottom-cta"
      className="bg-surface-muted py-16"
    >
      <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-6 rounded-card border border-surface-border bg-primary p-8 text-white sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2">
          <h2
            id="services-bottom-cta"
            className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {bottomCta.heading}
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {bottomCta.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={(e) => openDemoModal(e.currentTarget)}
            className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {bottomCta.buttonLabel}
          </button>
          <Link
            href={bottomCta.secondaryHref}
            className="inline-flex items-center justify-center rounded-control border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {bottomCta.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
