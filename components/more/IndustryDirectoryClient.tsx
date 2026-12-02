"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { IndustryDetail } from "@/content/more/types";

interface IndustryDirectoryClientProps {
  industries: IndustryDetail[];
}

export function IndustryDirectoryClient({
  industries,
}: IndustryDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return industries;
    return industries.filter(
      (ind) =>
        ind.name.toLowerCase().includes(query) ||
        ind.hero.subheading.toLowerCase().includes(query)
    );
  }, [industries, searchQuery]);

  return (
    <section
      aria-labelledby="ind-directory-heading"
      className="bg-surface py-14 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="ind-directory-heading"
              className="font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              Industries We Engineer For ({filtered.length} of {industries.length})
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              Select any vertical to inspect domain challenges, software architecture patterns, and relevant AI agents.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <label htmlFor="industry-search-input" className="sr-only">
              Search industries
            </label>
            <input
              id="industry-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search industries (e.g. Hospitality, Aviation)..."
              className="w-full rounded-control border border-surface-border bg-surface px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-card border border-dashed border-surface-border bg-surface-muted p-8 text-center">
            <p className="font-heading text-base font-bold text-primary">
              No matching industries found
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-4 inline-flex rounded-control bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary/90"
            >
              Show All {industries.length} Industries
            </button>
          </div>
        ) : (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((industry) => (
              <li key={industry.slug} className="h-full">
                <Link
                  href={industry.href}
                  className="group flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card transition-all hover:border-accent hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <h3 className="font-heading text-lg font-bold text-primary group-hover:text-accent">
                    {industry.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {industry.hero.subheading}
                  </p>
                  <span className="mt-4 inline-flex items-center text-xs font-semibold text-accent">
                    Explore {industry.name} →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
