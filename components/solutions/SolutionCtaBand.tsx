"use client";

import Link from "next/link";
import { solutionsSharedContent } from "@/content/solutions/shared";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function SolutionCtaBand() {
  const { ctaBand } = solutionsSharedContent;
  const { openDemoModal } = useDemoModal();

  return (
    <section
      aria-labelledby="solution-cta-band-heading"
      className="bg-primary py-16 text-white"
    >
      <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2">
          <h2
            id="solution-cta-band-heading"
            className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {ctaBand.heading}
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {ctaBand.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={(e) => openDemoModal(e.currentTarget)}
            className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {ctaBand.primaryCtaLabel}
          </button>
          <Link
            href={ctaBand.secondaryCtaHref}
            className="inline-flex items-center justify-center rounded-control border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {ctaBand.secondaryCtaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
