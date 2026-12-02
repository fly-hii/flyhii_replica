import { commitmentsContent } from "@/content/home/commitments";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";

export function CommitmentsSection() {
  return (
    <section
      aria-labelledby="commitments-heading"
      className="bg-surface-muted py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="commitments-heading"
          eyebrow={commitmentsContent.eyebrow}
          heading={commitmentsContent.heading}
          subtitle={commitmentsContent.subtitle}
        />

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {commitmentsContent.items.map((item) => (
            <li key={item.id} className="h-full min-w-0">
              <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-control bg-primary text-white">
                  <SiteIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-primary">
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
