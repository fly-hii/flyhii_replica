import type { Metadata } from "next";
import Link from "next/link";
import {
  industriesCatalog,
  moreSharedContent,
  TECH_CATEGORIES,
  technologiesCatalog,
} from "@/content/more";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { MoreCtaBand } from "@/components/more/MoreCtaBand";

export const metadata: Metadata = buildPageMetadata({
  title: moreSharedContent.hubSeo.title,
  description: moreSharedContent.hubSeo.description,
  path: "/more",
  section: "Capabilities Directory",
});

export default function MoreHubPage() {
  return (
    <>
      <section
        aria-labelledby="more-hub-heading"
        className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Technologies & Industries", path: "/more" },
            ]}
          />

          <div className="mt-6 max-w-3xl space-y-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              Engineering Breadth
            </p>
            <h1
              id="more-hub-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Technologies &amp; Industries
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Inspect the {technologiesCatalog.length} core languages, frameworks,
              cloud platforms, and data tools we engineer with—plus{" "}
              {industriesCatalog.length} domain verticals we serve.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-directories-heading" className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <h2 id="more-directories-heading" className="sr-only">
            Directories Overview
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            <article className="flex flex-col rounded-card border border-surface-border bg-surface p-8 shadow-card">
              <span className="inline-flex w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                {technologiesCatalog.length} Stacks Across {TECH_CATEGORIES.length} Layers
              </span>
              <h3 className="mt-4 font-heading text-2xl font-bold text-primary">
                All Technologies
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                Browse Languages, Frameworks, Cloud providers, Data/AI tooling, and Mobile engineering practices.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {TECH_CATEGORIES.map((category) => (
                  <span
                    key={category}
                    className="rounded-control border border-surface-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {category}
                  </span>
                ))}
              </div>
              <Link
                href="/more/technologies/all"
                className="mt-6 inline-flex w-fit items-center rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
              >
                Explore All {technologiesCatalog.length} Technologies →
              </Link>
            </article>

            <article className="flex flex-col rounded-card border border-surface-border bg-surface p-8 shadow-card">
              <span className="inline-flex w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                {industriesCatalog.length} Domain Verticals
              </span>
              <h3 className="mt-4 font-heading text-2xl font-bold text-primary">
                All Industries
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                Review domain challenges, software architectures, and relevant AI agents across regulated, operational, and consumer markets.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {industriesCatalog.slice(0, 6).map((ind) => (
                  <span
                    key={ind.slug}
                    className="rounded-control border border-surface-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {ind.name}
                  </span>
                ))}
              </div>
              <Link
                href="/more/industries/all"
                className="mt-6 inline-flex w-fit items-center rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
              >
                Explore All {industriesCatalog.length} Industries →
              </Link>
            </article>
          </div>
        </div>
      </section>

      <MoreCtaBand />
    </>
  );
}
