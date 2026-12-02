import type { ServiceDetail } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ServiceTechStackProps {
  service: ServiceDetail;
}

export function ServiceTechStack({ service }: ServiceTechStackProps) {
  const { techStack } = service;

  return (
    <section
      aria-labelledby="service-stack-heading"
      className="bg-surface-muted py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="service-stack-heading"
          eyebrow="Technology Stack"
          heading={techStack.heading}
          subtitle={techStack.subtitle}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {techStack.groups.map((group) => (
            <div
              key={group.category}
              className="rounded-card border border-surface-border bg-surface p-6 shadow-card"
            >
              <h3 className="font-heading text-base font-bold text-primary">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-control border border-surface-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
