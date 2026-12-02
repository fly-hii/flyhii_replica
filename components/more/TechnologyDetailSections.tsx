import Link from "next/link";
import { moreSharedContent } from "@/content/more/shared";
import type { TechnologyDetail } from "@/content/more/types";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { MoreFaqAccordion } from "@/components/more/MoreFaqAccordion";
import { MoreCtaBand } from "@/components/more/MoreCtaBand";

interface TechnologyDetailSectionsProps {
  tech: TechnologyDetail;
}

export function TechnologyDetailSections({
  tech,
}: TechnologyDetailSectionsProps) {
  const { engagementModels } = moreSharedContent;

  return (
    <>
      <section
        aria-labelledby="tech-hero-heading"
        className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Technologies", path: "/more/technologies/all" },
              { name: tech.name, path: tech.href },
            ]}
          />

          <div className="mt-6 max-w-3xl space-y-5">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-200">
              {tech.category}
            </span>
            <h1
              id="tech-hero-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {tech.hero.headline}
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {tech.hero.subheading}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Discuss a {tech.name} Build
              </Link>
              <Link
                href="/more/technologies/all"
                className="inline-flex items-center justify-center rounded-control border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                All 24 Technologies
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-tech-heading" className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
              Engineering Rationale
            </p>
            <h2
              id="why-tech-heading"
              className="mt-2 font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              Why We Use {tech.name}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {tech.whyWeUseIt.summary}
            </p>
          </div>

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {tech.whyWeUseIt.strengths.map((item) => (
              <li key={item.title} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface-muted/60 p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <SiteIcon name="check-badge" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="tech-services-heading"
        className="bg-surface-muted py-16 lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="tech-services-heading"
            eyebrow="Capabilities"
            heading={`Services We Deliver With ${tech.name}`}
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tech.servicesDelivered.map((svc) => (
              <li key={svc.title} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                  <h3 className="font-heading text-lg font-bold text-primary">
                    {svc.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {svc.detail}
                  </p>
                  <Link
                    href={svc.serviceHref}
                    className="mt-4 inline-flex items-center text-sm font-semibold text-accent hover:underline"
                  >
                    View Practice Details →
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="tech-projects-heading"
        className="bg-surface py-16 lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="tech-projects-heading"
            eyebrow="Project Patterns"
            heading={`Typical ${tech.name} Workloads`}
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {tech.typicalProjects.map((project) => (
              <li key={project.title}>
                <article className="rounded-card border border-surface-border bg-surface-muted/50 p-6">
                  <h3 className="font-heading text-lg font-bold text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.scope}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="engagement-models-heading"
        className="bg-surface-muted py-16 lg:py-20"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="engagement-models-heading"
            eyebrow="Collaboration"
            heading={engagementModels.heading}
            subtitle={engagementModels.subtitle}
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {engagementModels.models.map((model) => (
              <li key={model.id} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                  <h3 className="font-heading text-lg font-bold text-primary">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm text-ink-muted">
                    <span className="font-semibold text-primary">Best for: </span>
                    {model.bestFor}
                  </p>
                  <p className="mt-2 flex-1 text-sm text-ink-muted">
                    <span className="font-semibold text-primary">Structure: </span>
                    {model.structure}
                  </p>
                  <p className="mt-4 border-t border-surface-border pt-3 text-xs text-ink-muted">
                    {model.cadence}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <MoreFaqAccordion faqs={tech.faqs} surfaceClassName="bg-surface" />
      <MoreCtaBand />
    </>
  );
}
