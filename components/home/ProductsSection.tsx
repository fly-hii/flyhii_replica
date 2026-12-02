"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  productsContent,
  type ProductCategory,
  type ProductItem,
} from "@/content/home/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";

type FilterValue = "All" | ProductCategory;

export function ProductsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterValue>("All");
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalTitleId = useId();
  const shouldReduceMotion = useReducedMotion();

  useBodyScrollLock(Boolean(activeProduct));

  useFocusTrap({
    isOpen: Boolean(activeProduct),
    containerRef: modalRef,
    initialFocusRef: closeButtonRef,
    restoreFocusRef: lastTriggerRef,
    onEscape: () => setActiveProduct(null),
  });

  const filterOptions: FilterValue[] = [
    "All",
    ...productsContent.categories,
  ];

  const visibleProducts =
    selectedFilter === "All"
      ? productsContent.items
      : productsContent.items.filter((item) => item.category === selectedFilter);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="products-heading"
          eyebrow={productsContent.eyebrow}
          heading={productsContent.heading}
          subtitle={productsContent.subtitle}
        />

        <div
          role="group"
          aria-label="Filter products by category"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {filterOptions.map((category) => {
            const active = selectedFilter === category;
            const label =
              category === "All" ? productsContent.allFilterLabel : category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedFilter(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary text-white"
                    : "border border-surface-border bg-surface text-ink-muted hover:border-accent hover:text-accent"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <li key={product.id} className="h-full min-w-0">
              <article className="flex h-full flex-col rounded-card border border-surface-border bg-surface p-6 shadow-card">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-control border border-surface-border bg-surface-muted">
                    {product.logoSrc ? (
                      <Image
                        src={product.logoSrc}
                        alt={product.logoAlt}
                        width={44}
                        height={44}
                        loading="lazy"
                        className="h-full w-full object-contain p-1.5"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="font-heading text-sm font-bold text-primary"
                      >
                        {product.title.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                    {product.category}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-base font-bold text-primary">
                  {product.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-muted">
                  {product.description}
                </p>

                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTriggerRef.current = e.currentTarget;
                      setActiveProduct(product);
                    }}
                    className="inline-flex items-center rounded-control border border-surface-border px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
                  >
                    {productsContent.viewButtonLabel}
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveProduct(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={modalTitleId}
              tabIndex={-1}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
              className="w-full max-w-md rounded-card border border-surface-border bg-surface p-6 text-ink shadow-panel"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                    {activeProduct.category}
                    {!activeProduct.categoryVerified ? " [CONFIRM]" : ""}
                  </span>
                  <h3
                    id={modalTitleId}
                    className="mt-2 font-heading text-xl font-bold text-primary"
                  >
                    {activeProduct.title}
                  </h3>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  aria-label={productsContent.closeModalLabel}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-surface-border text-ink-muted hover:bg-surface-muted hover:text-ink"
                >
                  ✕
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {activeProduct.description}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-surface-border pt-4 text-xs text-ink-muted">
                {activeProduct.highlights.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>

              <div className="mt-6 flex justify-end">
                {activeProduct.externalUrl &&
                activeProduct.externalUrl.startsWith("https://") ? (
                  <a
                    href={activeProduct.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-control bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
                  >
                    {productsContent.visitLinkLabel}
                  </a>
                ) : (
                  <span className="rounded-control border border-dashed border-surface-border bg-surface-muted px-3 py-2 text-xs text-ink-muted">
                    {productsContent.externalLinkPendingLabel}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
