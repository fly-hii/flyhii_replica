"use client";

import { useState } from "react";
import Image from "next/image";
import {
  careersContent,
  type JobPosting,
} from "@/content/jobs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RoleDetailDrawer } from "@/components/careers/RoleDetailDrawer";
import { CareerApplicationForm } from "@/components/careers/CareerApplicationForm";

interface CareersClientSectionProps {
  roles: JobPosting[];
}

export function CareersClientSection({ roles }: CareersClientSectionProps) {
  const [drawerRole, setDrawerRole] = useState<JobPosting | null>(null);
  const [selectedRole, setSelectedRole] = useState<{ id: string; title: string }>(
    roles[0]
      ? { id: roles[0].id, title: roles[0].title }
      : careersContent.generalRole
  );

  const handleApplyFromDrawer = (role: JobPosting) => {
    setSelectedRole({ id: role.id, title: role.title });
    setDrawerRole(null);
    const formEl = document.getElementById("careers-application-form");
    formEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section aria-labelledby="careers-openings-heading" className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="careers-openings-heading"
            eyebrow="Open Positions"
            heading={careersContent.openingsSection.heading}
            subtitle={careersContent.openingsSection.subtitle}
          />

          {roles.length === 0 ? (
            <div className="mx-auto mt-10 max-w-2xl rounded-card border border-dashed border-surface-border bg-surface-muted/70 p-8 text-center">
              <h3 className="font-heading text-lg font-bold text-primary">
                {careersContent.openingsSection.emptyState.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {careersContent.openingsSection.emptyState.description}
              </p>
              <a
                href="#careers-application-form"
                onClick={() => setSelectedRole(careersContent.generalRole)}
                className="mt-5 inline-flex items-center justify-center rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
              >
                {careersContent.openingsSection.emptyState.ctaLabel}
              </a>
            </div>
          ) : (
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {roles.map((role) => (
                <li key={role.id}>
                  <article className="flex h-full flex-col justify-between rounded-card border border-surface-border bg-surface p-6 shadow-card">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                          {role.department}
                        </span>
                        <span className="text-xs font-medium text-ink-muted">
                          {role.type}
                        </span>
                      </div>
                      <h3 className="mt-4 font-heading text-xl font-bold text-primary">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-ink-muted">
                        {role.location} · Experience: {role.experience}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {role.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3 pt-4 border-t border-surface-border">
                      <button
                        type="button"
                        onClick={() => setDrawerRole(role)}
                        className="inline-flex items-center rounded-control border border-surface-border px-4 py-2 text-xs font-semibold text-primary hover:border-accent hover:text-accent"
                      >
                        View Role Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyFromDrawer(role)}
                        className="inline-flex items-center rounded-control bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover"
                      >
                        Apply Now
                      </button>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="careers-culture-heading" className="bg-surface-muted py-16 lg:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeading
            id="careers-culture-heading"
            eyebrow="Working Here"
            heading={careersContent.culture.heading}
            subtitle={careersContent.culture.subtitle}
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {careersContent.culture.highlights.map((item) => (
              <li key={item.title} className="rounded-card border border-surface-border bg-surface p-6 shadow-card">
                <h3 className="font-heading text-lg font-bold text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {careersContent.culture.photos.map((photo) => (
              <figure
                key={photo.id}
                className="overflow-hidden rounded-card border border-surface-border bg-surface shadow-card"
              >
                <div className="relative aspect-[16/10] w-full bg-surface-muted">
                  {photo.imageSrc ? (
                    <Image
                      src={photo.imageSrc}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={photo.alt}
                      className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-xs font-medium text-ink-muted"
                    >
                      {photo.placeholderLabel}
                    </div>
                  )}
                </div>
                <figcaption className="px-5 py-3 text-xs font-medium text-ink-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Job application form" className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <CareerApplicationForm selectedRole={selectedRole} />
          </div>
        </div>
      </section>

      <RoleDetailDrawer
        role={drawerRole}
        onClose={() => setDrawerRole(null)}
        onApply={handleApplyFromDrawer}
      />
    </>
  );
}
