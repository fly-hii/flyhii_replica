import { aboutContent } from "@/content/home/about";
import { aboutPageContent } from "@/content/about";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { StatsGrid } from "@/components/ui/StatsGrid";

export function AboutHero() {
  const { hero } = aboutPageContent;

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="border-b border-white/10 bg-primary py-14 text-white lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <Breadcrumb
          tone="light"
          items={[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]}
        />

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              {hero.eyebrow}
            </p>
            <h1
              id="about-hero-heading"
              className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {hero.heading}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-card border border-white/15 bg-white p-5 text-ink shadow-card">
              <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-wider text-accent">
                {hero.statsHeading}
              </p>
              <StatsGrid stats={aboutContent.stats} columns={2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
