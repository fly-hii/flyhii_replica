import Image from "next/image";
import type { ApprovedTestimonial } from "@/content/solutions/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SolutionTestimonialsProps {
  testimonials: ApprovedTestimonial[];
}

export function SolutionTestimonials({
  testimonials,
}: SolutionTestimonialsProps) {
  const verified = testimonials.filter(
    (item) =>
      item.hasWrittenPermission &&
      item.personName.trim().length > 0 &&
      item.company.trim().length > 0 &&
      Boolean(item.photoSrc)
  );

  // Hidden intentionally until real written-permission client quotes are confirmed.
  if (verified.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="solution-testimonials-heading"
      className="bg-surface py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="solution-testimonials-heading"
          eyebrow="Client Feedback"
          heading="Verified Deployments"
        />

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {verified.map((item) => (
            <li key={item.id}>
              <article className="flex h-full flex-col justify-between rounded-card border border-surface-border bg-surface-muted/40 p-6 shadow-card">
                <blockquote className="text-sm leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div className="mt-5 flex items-center gap-3 pt-4 border-t border-surface-border">
                  {item.photoSrc && (
                    <Image
                      src={item.photoSrc}
                      alt={item.personName}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  )}
                  <div className="text-xs">
                    <p className="font-bold text-primary">{item.personName}</p>
                    <p className="text-ink-muted">
                      {item.role}, {item.company}
                    </p>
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
