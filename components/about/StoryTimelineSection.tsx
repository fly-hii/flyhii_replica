import { aboutPageContent } from "@/content/about";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function StoryTimelineSection() {
  const { story } = aboutPageContent;

  return (
    <section aria-labelledby="story-heading" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <SectionHeading
              id="story-heading"
              eyebrow={story.eyebrow}
              heading={story.heading}
              subtitle={story.subtitle}
              align="left"
            />
            {story.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-7">
            <h3 className="mb-6 font-heading text-sm font-semibold uppercase tracking-wider text-accent">
              {story.milestonesHeading}
            </h3>
            <ol className="relative space-y-6 border-l-2 border-surface-border pl-6">
              {story.milestones.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-accent shadow-sm"
                  />
                  <article className="rounded-card border border-surface-border bg-surface-muted/60 p-5">
                    <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                      {item.year}
                    </span>
                    <h4 className="mt-3 font-heading text-lg font-bold text-primary">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
