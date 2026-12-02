import { siteContent } from "@/content/site";
import { SiteIcon } from "@/components/ui/SiteIcon";

interface SocialLinksProps {
  surface?: "light" | "dark";
  className?: string;
}

export function SocialLinks({
  surface = "light",
  className = "",
}: SocialLinksProps) {
  const isDarkSurface = surface === "dark";

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {siteContent.social.map((item) => {
        const isConfigured =
          item.url.startsWith("https://") || item.url.startsWith("http://");

        if (isConfigured) {
          return (
            <li key={item.id}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.ariaLabel}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-control border transition-colors ${
                  isDarkSurface
                    ? "border-white/20 bg-white/5 text-white hover:border-white/50 hover:bg-white/15"
                    : "border-surface-border bg-surface text-primary hover:border-accent hover:text-accent"
                }`}
              >
                <SiteIcon name={item.id} className="h-4 w-4" />
              </a>
            </li>
          );
        }

        return (
          <li key={item.id}>
            <span
              title={item.url}
              className={`inline-flex items-center gap-1.5 rounded-control border border-dashed px-2.5 py-2 text-xs ${
                isDarkSurface
                  ? "border-white/25 bg-white/5 text-slate-300"
                  : "border-surface-border bg-surface-muted text-ink-muted"
              }`}
            >
              <SiteIcon
                name={item.id}
                className={`h-4 w-4 ${isDarkSurface ? "text-white" : "text-primary"}`}
              />
              <span>{item.url}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
