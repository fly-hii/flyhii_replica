import { technologyPartnersContent } from "@/content/home/technologyPartners";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechnologyPartnersSection() {
  return (
    <section
      aria-labelledby="tech-partners-heading"
      className="bg-surface-muted py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="tech-partners-heading"
          eyebrow={technologyPartnersContent.eyebrow}
          heading={technologyPartnersContent.heading}
          subtitle={technologyPartnersContent.subtitle}
        />

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {technologyPartnersContent.items.map((tech) => (
            <li key={tech.id} className="min-w-0">
              <div className="flex h-full flex-col justify-between rounded-card border border-surface-border bg-surface p-5 shadow-card">
                <p className="font-heading text-base font-bold text-primary">
                  {tech.name}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{tech.category}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-ink-muted">
          {technologyPartnersContent.partnershipDisclaimer}
        </p>
      </div>
    </section>
  );
}
