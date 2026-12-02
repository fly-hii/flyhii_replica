"use client";

import { useState } from "react";
import Link from "next/link";
import type { SolutionCategory, SolutionDetail } from "@/content/solutions/types";
import { NavIcon } from "@/components/ui/NavIcon";

interface SolutionsOverviewClientProps {
  solutions: SolutionDetail[];
}

type FilterOption = "all" | SolutionCategory;

export function SolutionsOverviewClient({
  solutions,
}: SolutionsOverviewClientProps) {
  const [filter, setFilter] = useState<FilterOption>("all");

  const capabilityCount = solutions.filter((s) => s.category === "capability").length;
  const industryCount = solutions.filter((s) => s.category === "industry").length;

  const filtered =
    filter === "all"
      ? solutions
      : solutions.filter((item) => item.category === filter);

  const filterButtons: Array<{ id: FilterOption; label: string }> = [
    { id: "all", label: `All Solutions (${solutions.length})` },
    { id: "capability", label: `AI Capabilities (${capabilityCount})` },
    { id: "industry", label: `Industry Solutions (${industryCount})` },
  ];

  return (
    <section
      aria-labelledby="solutions-catalog-heading"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2
              id="solutions-catalog-heading"
              className="font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              Capabilities & Verticals Directory
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              Select any capability or industry solution to inspect workflows,
              security practices, and interactive sample scenarios.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter solutions by category"
            className="flex flex-wrap gap-2"
          >
            {filterButtons.map((btn) => {
              const isSelected = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFilter(btn.id)}
                  className={`rounded-control px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? "bg-primary text-white"
                      : "border border-surface-border bg-surface text-ink hover:border-accent hover:text-accent"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (
            <li key={item.slug} className="h-full min-w-0">
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card transition-all hover:border-accent hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-control bg-accent-soft text-accent">
                    <NavIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-primary">
                    {item.category === "capability" ? "Agent" : "Industry"}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold text-primary group-hover:text-accent">
                  {item.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {item.shortDescription}
                </p>

                <span className="mt-5 inline-flex items-center text-sm font-semibold text-accent">
                  Explore Solution →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
