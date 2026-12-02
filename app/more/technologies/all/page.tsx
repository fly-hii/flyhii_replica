import type { Metadata } from "next";
import { moreSharedContent, technologiesCatalog } from "@/content/more";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { TechnologyDirectoryClient } from "@/components/more/TechnologyDirectoryClient";
import { MoreCtaBand } from "@/components/more/MoreCtaBand";

export const metadata: Metadata = buildPageMetadata({
  title: moreSharedContent.technologiesDirectorySeo.title,
  description: moreSharedContent.technologiesDirectorySeo.description,
  path: "/more/technologies/all",
  section: "Technologies",
});

export default function AllTechnologiesPage() {
  return (
    <>
      <section
        aria-labelledby="all-tech-hero-heading"
        className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Technologies", path: "/more/technologies/all" },
            ]}
          />

          <div className="mt-6 max-w-3xl space-y-4">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              Technology Stack ({technologiesCatalog.length})
            </p>
            <h1
              id="all-tech-hero-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Languages, Frameworks, Cloud &amp; Data Stacks
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Filter by architecture category or explore each technology&apos;s delivery fit, typical projects, and team collaboration options.
            </p>
          </div>
        </div>
      </section>

      <TechnologyDirectoryClient technologies={technologiesCatalog} />
      <MoreCtaBand />
    </>
  );
}
