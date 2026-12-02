"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TECH_CATEGORIES } from "@/content/more/technologies";
import type { TechCategory, TechnologyDetail } from "@/content/more/types";

interface TechnologyDirectoryClientProps {
  technologies: TechnologyDetail[];
}

export function TechnologyDirectoryClient({
  technologies,
}: TechnologyDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | TechCategory>(
    "All"
  );

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return technologies.filter((tech) => {
      const categoryMatch =
        selectedCategory === "All" || tech.category === selectedCategory;
      const searchMatch =
        query.length === 0 ||
        tech.name.toLowerCase().includes(query) ||
        tech.category.toLowerCase().includes(query) ||
        tech.hero.subheading.toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
  }, [technologies, searchQuery, selectedCategory]);

  return (
    <section
      aria-labelledby="tech-directory-heading"
      className="bg-surface py-14 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="tech-directory-heading"
              className="font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              Browse Engineering Stack ({filtered.length} of {technologies.length})
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              Filter by platform layer or search by language, framework, cloud, or tool name.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <label htmlFor="tech-search-input" className="sr-only">
              Search technologies
            </label>
            <input
              id="tech-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies (e.g. Python, Next.js, AWS)..."
              className="w-full rounded-control border border-surface-border bg-surface px-4 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter technologies by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {(["All", ...TECH_CATEGORIES] as const).map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-control px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isSelected
                    ? "bg-primary text-white"
                    : "border border-surface-border bg-surface text-ink hover:border-accent hover:text-accent"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-card border border-dashed border-surface-border bg-surface-muted p-8 text-center">
            <p className="font-heading text-base font-bold text-primary">
              No matching technologies found
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Try clearing your search filter or viewing all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 inline-flex rounded-control bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary/90"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((tech) => (
              <li key={tech.slug} className="h-full">
                <Link
                  href={tech.href}
                  className="group flex h-full flex-col rounded-card border border-surface-border bg-surface p-5 shadow-card transition-all hover:border-accent hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="inline-flex w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    {tech.category}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-primary group-hover:text-accent">
                    {tech.name}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {tech.hero.subheading}
                  </p>
                  <span className="mt-4 inline-flex items-center text-xs font-semibold text-accent">
                    Explore {tech.name} →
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
