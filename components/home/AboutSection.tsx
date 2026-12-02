import Link from "next/link";
import Image from "next/image";
import { aboutContent } from "@/content/home/about";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsGrid } from "@/components/ui/StatsGrid";

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          {aboutContent.images.map((img, index) => (
            <div
              key={img.placeholderLabel}
              className={`relative overflow-hidden rounded-card border border-surface-border bg-surface-muted shadow-card ${
                index === 0 ? "aspect-[4/5]" : "mt-8 aspect-[4/5]"
              }`}
            >
              {img.src ? (
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 50vw, 280px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-surface-muted to-accent-soft/60 p-4 text-center">
                  <span className="text-xs font-semibold text-primary">
                    {img.placeholderLabel}
                  </span>
                  <span className="mt-1 text-[11px] text-ink-muted">{img.alt}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="lg:col-span-6">
          <SectionHeading
            id="about-heading"
            eyebrow={aboutContent.eyebrow}
            heading={aboutContent.heading}
            subtitle={aboutContent.description}
            align="left"
          />

          <ul className="mt-6 space-y-3">
            {aboutContent.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-ink">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <StatsGrid stats={aboutContent.stats} columns={2} />
          </div>

          <div className="mt-8">
            <Link
              href={aboutContent.cta.href}
              className="inline-flex items-center rounded-control bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              {aboutContent.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
