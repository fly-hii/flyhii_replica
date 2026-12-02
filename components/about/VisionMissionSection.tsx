import { aboutPageContent } from "@/content/about";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";

export function VisionMissionSection() {
  const { visionMission } = aboutPageContent;

  return (
    <section
      aria-labelledby="vision-mission-heading"
      className="bg-surface-muted py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="vision-mission-heading"
          eyebrow={visionMission.eyebrow}
          heading={visionMission.heading}
          subtitle={visionMission.subtitle}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="rounded-card border border-surface-border bg-surface p-7 shadow-card">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-control bg-accent-soft text-accent">
              <SiteIcon name="eye" className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-heading text-xl font-bold text-primary">
              {visionMission.visionTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {visionMission.visionDescription}
            </p>
          </article>

          <article className="rounded-card border border-surface-border bg-surface p-7 shadow-card">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-control bg-accent-soft text-accent">
              <SiteIcon name="sparkles" className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-heading text-xl font-bold text-primary">
              {visionMission.missionTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {visionMission.missionDescription}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
