"use client";

import { useState } from "react";
import type { SolutionInteractiveDemo } from "@/content/solutions/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SolutionInteractiveDemoProps {
  demo?: SolutionInteractiveDemo;
}

export function SolutionInteractiveDemoSection({
  demo,
}: SolutionInteractiveDemoProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!demo || demo.scenarios.length === 0) {
    return null;
  }

  const activeScenario = demo.scenarios[selectedIndex] ?? demo.scenarios[0];

  return (
    <section
      id="solution-interactive-demo"
      aria-labelledby="solution-demo-heading"
      className="bg-surface-muted py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <span className="mb-3 inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
            {demo.sampleBadge}
          </span>
          <SectionHeading
            id="solution-demo-heading"
            eyebrow="Interactive Preview"
            heading={demo.heading}
            subtitle={demo.subtitle}
          />
          <p className="mt-2 max-w-2xl text-xs text-ink-muted">{demo.disclaimer}</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Sample scenario selector">
          {demo.scenarios.map((scenario, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={scenario.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={`rounded-control px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isSelected
                    ? "bg-primary text-white"
                    : "border border-surface-border bg-surface text-ink hover:border-accent hover:text-accent"
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-card border border-surface-border bg-surface p-6 shadow-card">
            <div className="flex items-center justify-between gap-2 border-b border-surface-border pb-3">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary">
                {activeScenario.inputTitle}
              </h3>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                {demo.sampleBadge}
              </span>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              {activeScenario.inputRows.map((row) => (
                <div
                  key={row.label}
                  className="rounded-control border border-surface-border bg-surface-muted/60 p-3"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    {row.label}
                  </dt>
                  <dd className="mt-1 break-words font-mono text-xs text-ink sm:text-sm">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-card border border-accent/30 bg-surface p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-border pb-3">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary">
                {activeScenario.outputTitle}
              </h3>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                {activeScenario.outputStatus}
              </span>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              {activeScenario.outputRows.map((row) => {
                const styleClass =
                  row.severity === "warning"
                    ? "border-amber-200 bg-amber-50/70"
                    : row.severity === "ok"
                    ? "border-emerald-200 bg-emerald-50/70"
                    : "border-surface-border bg-surface-muted/60";

                return (
                  <div key={row.label} className={`rounded-control border p-3 ${styleClass}`}>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {row.label}
                    </dt>
                    <dd className="mt-1 break-words text-sm text-ink">
                      {row.value}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              Note: {activeScenario.notes}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
