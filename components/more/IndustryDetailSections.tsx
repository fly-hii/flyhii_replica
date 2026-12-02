import Link from "next/link";
import type { IndustryDetail } from "@/content/more/types";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { MoreFaqAccordion } from "@/components/more/MoreFaqAccordion";
import { MoreCtaBand } from "@/components/more/MoreCtaBand";

interface IndustryDetailSectionsProps {
  industry: IndustryDetail;
}

export function IndustryDetailSections({ industry }: IndustryDetailSectionsProps) {
  return (
    <>
      <section
        aria-labelledby="ind-hero-heading"
        className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Industries", path: "/more/industries/all" },
              { name: industry.name, path: industry.href },
            ]}
          />

          <div className="mt-6 max-w-3xl space-y-5">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-200">
              Industry Vertical · {industry.name}
            </span>
            <h1
              id="ind-hero-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {industry.hero.headline}
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {industry.hero.subheading}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Discuss {industry.name} Needs
              </Link>
              <Link
                href="/more/industries/all"
                className="inline-flex items-center justify-center rounded-control border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                All 18 Industries
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="ind-challenges-heading" className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="ind-challenges-heading"
            eyebrow="Pain Points"
            heading={`Operational Challenges in ${industry.name}`}
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {industry.challenges.map((challenge, idx) => (
              <li key={challenge.title} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface-muted/60 p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-control bg-red-50 font-heading text-xs font-bold text-red-800">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-primary">
                    {challenge.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {challenge.detail}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="ind-solutions-heading"
        className="bg-surface-muted py-16 lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="ind-solutions-heading"
            eyebrow="Architecture"
            heading="How Flyhii Solves These Bottlenecks"
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {industry.ourSolutions.map((sol) => (
              <li key={sol.title} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <SiteIcon name="check-badge" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-primary">
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {sol.detail}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="ind-products-heading"
        className="bg-surface py-16 lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="ind-products-heading"
            eyebrow="Relevant Capabilities"
            heading="Relevant Products, Agents & Practices"
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {industry.relevantProducts.map((item) => (
              <li key={item.href} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card transition-all hover:border-accent hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <h3 className="font-heading text-lg font-bold text-primary group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center text-sm font-semibold text-accent">
                    Explore Solution →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="ind-process-heading"
        className="bg-surface-muted py-16 lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="ind-process-heading"
            eyebrow="Delivery Process"
            heading={`Rolling Out ${industry.name} Software Safely`}
          />

          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {industry.process.map((step) => (
              <li key={step.step} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                  <span className="font-heading text-2xl font-extrabold text-accent">
                    {step.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {step.detail}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <MoreFaqAccordion faqs={industry.faqs} surfaceClassName="bg-surface" />
      <MoreCtaBand />
    </>
  );
}
