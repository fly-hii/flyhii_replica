import { whyUsContent } from "@/content/home/whyUs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";

export function WhyUsSection() {
  return (
    <section
      aria-labelledby="why-us-heading"
      className="bg-surface-muted py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="why-us-heading"
          eyebrow={whyUsContent.eyebrow}
          heading={whyUsContent.heading}
          subtitle={whyUsContent.subtitle}
        />

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUsContent.items.map((item) => (
            <li key={item.id} className="h-full min-w-0">
              <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-5 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <SiteIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {item.statement}
                </p>
                {item.confirmNote && (
                  <p className="mt-3 text-[11px] font-medium text-accent">
                    {item.confirmNote}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
