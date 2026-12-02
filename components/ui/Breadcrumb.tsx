import Link from "next/link";
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from "@/lib/seo/jsonLd";
import { JsonLd } from "@/components/seo/JsonLd";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
  className?: string;
}

export function Breadcrumb({
  items,
  tone = "dark",
  className = "",
}: BreadcrumbProps) {
  if (items.length === 0) return null;

  const isLightOnDark = tone === "light";

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(items)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol
          className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium ${
            isLightOnDark ? "text-slate-300" : "text-ink-muted"
          }`}
        >
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.path}-${index}`} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={isLightOnDark ? "text-slate-400" : "text-slate-400"}
                  >
                    /
                  </span>
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={
                      isLightOnDark
                        ? "font-semibold text-white"
                        : "font-semibold text-primary"
                    }
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={`rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                      isLightOnDark
                        ? "hover:text-white focus-visible:ring-white/80"
                        : "hover:text-accent focus-visible:ring-accent"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
