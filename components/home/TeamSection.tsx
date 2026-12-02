import Image from "next/image";
import { teamContent, type TeamMember } from "@/content/home/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";

interface TeamSectionProps {
  headingId?: string;
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  members?: TeamMember[];
  surfaceClassName?: string;
}

function getInitials(name: string): string {
  return name
    .replace(/^Dr\.\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TeamSection({
  headingId = "team-heading",
  eyebrow = teamContent.eyebrow,
  heading = teamContent.heading,
  subtitle = teamContent.subtitle,
  members = teamContent.members,
  surfaceClassName = "bg-surface-muted",
}: TeamSectionProps) {
  const orderedMembers = [...members].sort(
    (a, b) => Number(b.isLeadership) - Number(a.isLeadership)
  );

  return (
    <section
      aria-labelledby={headingId}
      className={`${surfaceClassName} py-16 lg:py-24`}
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id={headingId}
          eyebrow={eyebrow}
          heading={heading}
          subtitle={subtitle}
        />

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {orderedMembers.map((member) => (
            <li key={member.id} className="h-full min-w-0">
              <article className="flex h-full flex-col overflow-hidden rounded-card border border-surface-border bg-surface shadow-card">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-muted">
                  {member.photoSrc ? (
                    <Image
                      src={member.photoSrc}
                      alt={member.photoAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 270px"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={member.photoAlt}
                      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-surface-muted to-accent-soft/50 p-4 text-center"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-white">
                        {getInitials(member.name)}
                      </span>
                      <span className="mt-3 text-xs font-medium text-ink-muted">
                        [CONFIRM: real 4:5 photo]
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 items-start justify-between gap-2 p-4">
                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-bold text-primary">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{member.role}</p>
                  </div>

                  {member.linkedinUrl && member.linkedinUrl.startsWith("https://") && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${teamContent.linkedinAriaPrefix} ${member.name}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control border border-surface-border text-primary transition-colors hover:border-accent hover:text-accent"
                    >
                      <SiteIcon name="linkedin" className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
