import { aboutPageContent } from "@/content/about";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";

export function CoreValuesSection() {
  const { values } = aboutPageContent;

  return (
    <section aria-labelledby="core-values-heading" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="core-values-heading"
          eyebrow={values.eyebrow}
          heading={values.heading}
          subtitle={values.subtitle}
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.items.map((item) => (
            <li key={item.id} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <SiteIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
