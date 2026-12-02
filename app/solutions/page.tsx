import type { Metadata } from "next";
import Link from "next/link";
import { allSolutions } from "@/content/solutions";
import { solutionsSharedContent } from "@/content/solutions/shared";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SolutionsOverviewClient } from "@/components/solutions/SolutionsOverviewClient";
import { SolutionCtaBand } from "@/components/solutions/SolutionCtaBand";

export const metadata: Metadata = buildPageMetadata({
  title: solutionsSharedContent.overviewSeo.title,
  description: solutionsSharedContent.overviewSeo.description,
  path: "/solutions",
  section: "Solutions",
});

export default function SolutionsOverviewPage() {
  const { overviewHero } = solutionsSharedContent;

  return (
    <>
      <section
        aria-labelledby="solutions-overview-heading"
        className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Solutions", path: "/solutions" },
            ]}
          />

          <div className="mt-6 max-w-3xl space-y-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              {overviewHero.eyebrow}
            </p>
            <h1
              id="solutions-overview-heading"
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

      <SolutionsOverviewClient solutions={allSolutions} />
      <SolutionCtaBand />
    </>
  );
}
