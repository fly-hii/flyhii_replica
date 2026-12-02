import type { SolutionDetail } from "@/content/solutions/types";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { NavIcon } from "@/components/ui/NavIcon";

interface SolutionHeroProps {
  solution: SolutionDetail;
}

export function SolutionHero({ solution }: SolutionHeroProps) {
  const secondaryAnchor = solution.interactiveDemo
    ? "#solution-interactive-demo"
    : "#solution-how-it-works";

  return (
    <section
      aria-labelledby="solution-hero-heading"
      className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <Breadcrumb
          tone="light"
          items={[
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
            { name: solution.title, path: solution.href },
          ]}
        />

        <div className="mt-6 max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-control bg-white/10 text-blue-300">
              <NavIcon name={solution.icon} className="h-5 w-5" />
            </span>
            <span className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              {solution.hero.eyebrow}
            </span>
          </div>

          <h1
            id="solution-hero-heading"
            className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {solution.hero.headline}
          </h1>

          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            {solution.hero.subheading}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#solution-demo-form"
              className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {solution.hero.primaryCtaLabel}
            </a>
            <a
              href={secondaryAnchor}
              className="inline-flex items-center justify-center rounded-control border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {solution.hero.secondaryCtaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
