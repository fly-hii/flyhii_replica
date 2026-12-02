"use client";

import Link from "next/link";
import { whyLeadingBrandsContent } from "@/content/home/whyLeadingBrands";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function WhyLeadingBrandsSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      aria-labelledby="why-brands-heading"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading
            id="why-brands-heading"
            eyebrow={whyLeadingBrandsContent.eyebrow}
            heading={whyLeadingBrandsContent.heading}
            subtitle={whyLeadingBrandsContent.subtitle}
            align="left"
          />

          <ul className="mt-8 space-y-5">
            {whyLeadingBrandsContent.points.map((point) => (
              <li key={point.id} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <SiteIcon name={point.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-primary">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {point.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={(e) => openDemoModal(e.currentTarget)}
              className="rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover"
            >
              {whyLeadingBrandsContent.primaryCtaLabel}
            </button>
            <Link
              href={whyLeadingBrandsContent.secondaryCta.href}
              className="rounded-control border border-surface-border px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
            >
              {whyLeadingBrandsContent.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-card border border-surface-border bg-gradient-to-br from-surface-muted via-accent-soft/50 to-surface p-8 shadow-card">
            <svg
              viewBox="0 0 420 300"
              fill="none"
              role="img"
              aria-label={whyLeadingBrandsContent.illustrationLabel}
              className="h-auto w-full"
            >
              <rect
                x="16"
                y="20"
                width="388"
                height="260"
                rx="16"
                className="fill-white stroke-slate-200"
                strokeWidth="1.5"
              />
              <rect
                x="44"
                y="52"
                width="148"
                height="68"
                rx="10"
                className="fill-[#0B1F3A]"
              />
              <rect
                x="228"
                y="52"
                width="148"
                height="68"
                rx="10"
                className="fill-[#EFF6FF] stroke-[#1D4ED8]"
                strokeWidth="1.5"
              />
              <rect
                x="44"
                y="176"
                width="332"
                height="72"
                rx="10"
                className="fill-slate-50 stroke-slate-200"
                strokeWidth="1.5"
              />
              <path
                d="M192 86H228M118 120V176M302 120V176"
                className="stroke-[#1D4ED8]"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <circle cx="118" cy="176" r="5" className="fill-[#1D4ED8]" />
              <circle cx="302" cy="176" r="5" className="fill-[#1D4ED8]" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
