import type { Metadata } from "next";
import { industriesCatalog, moreSharedContent } from "@/content/more";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { IndustryDirectoryClient } from "@/components/more/IndustryDirectoryClient";
import { MoreCtaBand } from "@/components/more/MoreCtaBand";

export const metadata: Metadata = buildPageMetadata({
  title: moreSharedContent.industriesDirectorySeo.title,
  description: moreSharedContent.industriesDirectorySeo.description,
  path: "/more/industries/all",
  section: "Industries",
});

export default function AllIndustriesPage() {
  return (
    <>
      <section
        aria-labelledby="all-ind-hero-heading"
        className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Industries", path: "/more/industries/all" },
            ]}
          />

          <div className="mt-6 max-w-3xl space-y-4">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              Domain Verticals ({industriesCatalog.length})
            </p>
            <h1
              id="all-ind-hero-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Industries We Build Software &amp; AI Solutions For
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore domain bottlenecks, proven engineering architectures, and relevant AI capabilities across {industriesCatalog.length} markets.
            </p>
          </div>
        </div>
      </section>

      <IndustryDirectoryClient industries={industriesCatalog} />
      <MoreCtaBand />
    </>
  );
}
