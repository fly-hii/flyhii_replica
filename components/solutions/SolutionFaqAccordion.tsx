"use client";

import { useState } from "react";
import type { SolutionFaq } from "@/content/solutions/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SolutionFaqAccordionProps {
  faqs: SolutionFaq[];
}

export function SolutionFaqAccordion({ faqs }: SolutionFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section
      aria-labelledby="solution-faq-heading"
      className="bg-surface py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="solution-faq-heading"
          eyebrow="FAQ"
          heading="Frequently Asked Questions"
          subtitle="Clear answers covering boundaries, hosting, and customization."
        />

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `solution-faq-btn-${idx}`;
            const panelId = `solution-faq-panel-${idx}`;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-card border border-surface-border bg-surface shadow-card"
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-primary transition-colors hover:bg-surface-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                  >
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-muted text-sm font-bold text-accent"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-surface-border px-5 py-4 text-sm leading-relaxed text-ink-muted"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
