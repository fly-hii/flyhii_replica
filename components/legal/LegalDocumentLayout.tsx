import Link from "next/link";
import type { LegalDocumentContent } from "@/content/legal";
import { siteContent } from "@/content/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

interface LegalDocumentLayoutProps {
  doc: LegalDocumentContent;
  path: string;
}

export function LegalDocumentLayout({ doc, path }: LegalDocumentLayoutProps) {
  return (
    <>
      <section
        aria-labelledby="legal-hero-heading"
        className="border-b border-white/10 bg-primary py-12 text-white lg:py-16"
      >
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <Breadcrumb
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: doc.title, path },
            ]}
          />

          <div className="mt-6 max-w-3xl space-y-4">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              {doc.eyebrow}
            </p>
            <h1
              id="legal-hero-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {doc.title}
            </h1>
            <p className="text-sm text-slate-300">
              Last updated: <span className="font-semibold text-white">{doc.lastUpdated}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="mb-8 rounded-card border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
            {doc.reviewNotice}
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="rounded-card border border-surface-border bg-surface-muted/70 p-5 lg:sticky lg:top-24">
                <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-primary">
                  Table of Contents
                </h2>
                <nav aria-label={`${doc.title} sections`} className="mt-3">
                  <ul className="space-y-2 text-sm">
                    {doc.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="block rounded-sm py-1 text-ink-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-6 border-t border-surface-border pt-4 text-xs text-ink-muted">
                  <p className="font-semibold text-primary">{siteContent.companyName}</p>
                  <p className="mt-1">
                    Contact:{" "}
                    <a
                      href={`mailto:${siteContent.contact.email}`}
                      className="text-accent hover:underline"
                    >
                      {siteContent.contact.email}
                    </a>
                  </p>
                  <Link
                    href="/contact"
                    className="mt-2 inline-block font-semibold text-accent hover:underline"
                  >
                    Contact Form →
                  </Link>
                </div>
              </div>
            </aside>

            <div className="space-y-10 lg:col-span-8">
              <p className="text-base leading-relaxed text-ink">{doc.intro}</p>

              {doc.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-24 space-y-3 border-t border-surface-border pt-6"
                >
                  <h2
                    id={`${section.id}-title`}
                    className="font-heading text-xl font-bold text-primary"
                  >
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-sm leading-relaxed text-ink-muted sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
