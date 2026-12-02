import Image from "next/image";
import { trustBarContent, type TrustEntry } from "@/content/home/trustBar";

function TrustTile({ item }: { item: TrustEntry }) {
  return (
    <li className="flex shrink-0 items-center gap-3 rounded-control border border-surface-border bg-surface px-4 py-2.5 shadow-sm">
      {item.logoSrc ? (
        <Image
          src={item.logoSrc}
          alt={item.name}
          width={96}
          height={28}
          loading="lazy"
          className="h-7 w-24 object-contain"
        />
      ) : (
        <span className="text-sm font-semibold text-primary">{item.name}</span>
      )}
      {item.statusNote && (
        <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
          {item.statusNote}
        </span>
      )}
    </li>
  );
}

export function TrustBarSection() {
  return (
    <section
      aria-label={trustBarContent.sectionAriaLabel}
      className="border-y border-surface-border bg-surface-muted py-10"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <p className="text-center text-sm font-semibold text-ink-muted">
          {trustBarContent.claimText}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink-muted">
              {trustBarContent.clientsHeading}
            </h2>
            <div className="marquee-viewport overflow-hidden">
              <div className="marquee-track gap-4">
                <ul className="flex shrink-0 items-center gap-4">
                  {trustBarContent.clients.map((client) => (
                    <TrustTile key={client.id} item={client} />
                  ))}
                </ul>
                <ul
                  aria-hidden="true"
                  className="marquee-duplicate flex shrink-0 items-center gap-4"
                >
                  {trustBarContent.clients.map((client) => (
                    <TrustTile key={`dup-${client.id}`} item={client} />
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink-muted">
              {trustBarContent.productsHeading}
            </h2>
            <div className="marquee-viewport overflow-hidden">
              <div className="marquee-track gap-4">
                <ul className="flex shrink-0 items-center gap-4">
                  {trustBarContent.products.map((product) => (
                    <TrustTile key={product.id} item={product} />
                  ))}
                </ul>
                <ul
                  aria-hidden="true"
                  className="marquee-duplicate flex shrink-0 items-center gap-4"
                >
                  {trustBarContent.products.map((product) => (
                    <TrustTile key={`dup-${product.id}`} item={product} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
