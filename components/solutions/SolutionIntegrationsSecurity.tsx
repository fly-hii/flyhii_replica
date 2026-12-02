import type { SolutionDetail } from "@/content/solutions/types";
import { solutionsSharedContent } from "@/content/solutions/shared";
import { SiteIcon } from "@/components/ui/SiteIcon";

interface SolutionIntegrationsSecurityProps {
  solution: SolutionDetail;
}

export function SolutionIntegrationsSecurity({
  solution,
}: SolutionIntegrationsSecurityProps) {
  const { integrations } = solution;
  const { securityPractices } = solutionsSharedContent;

  return (
    <section
      aria-labelledby="integrations-security-heading"
      className="bg-surface-muted py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-card border border-surface-border bg-surface p-6 shadow-card sm:p-8 lg:col-span-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
              Integrations
            </p>
            <h2
              id="integrations-security-heading"
              className="mt-2 font-heading text-2xl font-bold text-primary"
            >
              {integrations.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {integrations.subtitle}
            </p>

            <ul className="mt-6 space-y-3">
              {integrations.systems.map((sys) => (
                <li
                  key={sys.name}
                  className="flex items-center justify-between gap-3 rounded-control border border-surface-border bg-surface-muted/60 px-4 py-3 text-sm"
                >
                  <span className="font-medium text-primary">{sys.name}</span>
                  <span className="shrink-0 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                    {sys.category}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-surface-border bg-surface p-6 shadow-card sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-accent-soft text-accent">
                <SiteIcon name="shield" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
                  Architecture Controls
                </p>
                <h2 className="font-heading text-2xl font-bold text-primary">
                  {securityPractices.heading}
                </h2>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {securityPractices.subtitle}
            </p>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {securityPractices.items.map((practice) => (
                <li
                  key={practice.id}
                  className="rounded-control border border-surface-border bg-surface-muted/50 p-4"
                >
                  <h3 className="font-heading text-sm font-bold text-primary">
                    {practice.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {practice.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
