import Image from "next/image";
import { aboutPageContent } from "@/content/about";
import { teamContent } from "@/content/home/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";

function getInitials(name: string): string {
  return name
    .replace(/^Dr\.\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function LeadershipSection() {
  const { leadership } = aboutPageContent;
  const leaders = teamContent.members.filter((m) => m.isLeadership);

  return (
    <section
      aria-labelledby="leadership-heading"
      className="bg-surface-muted py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="leadership-heading"
          eyebrow={leadership.eyebrow}
          heading={leadership.heading}
          subtitle={leadership.subtitle}
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {leaders.map((leader) => (
            <li key={leader.id} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-card border border-surface-border bg-surface shadow-card">
                <div className="relative aspect-[4/4] w-full overflow-hidden bg-surface-muted">
                  {leader.photoSrc ? (
                    <Image
                      src={leader.photoSrc}
                      alt={leader.photoAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={leader.photoAlt}
                      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-surface-muted to-accent-soft/60 p-6 text-center"
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary font-heading text-xl font-bold text-white">
                        {getInitials(leader.name)}
                      </span>
                      <span className="mt-3 text-xs font-medium text-ink-muted">
                        [CONFIRM: real leadership headshot]
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-lg font-bold text-primary">
                          {leader.name}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-accent">
                          {leader.role}
                        </p>
                      </div>
                      {leader.linkedinUrl && leader.linkedinUrl.startsWith("https://") && (
                        <a
                          href={leader.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${teamContent.linkedinAriaPrefix} ${leader.name}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-surface-border text-primary transition-colors hover:border-accent hover:text-accent"
                        >
                          <SiteIcon name="linkedin" className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    {leader.bio && (
                      <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                        {leader.bio}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
