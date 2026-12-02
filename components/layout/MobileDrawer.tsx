"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navigationContent, type MegaMenuId } from "@/content/navigation";
import { siteContent } from "@/content/site";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { NavIcon } from "@/components/ui/NavIcon";

interface MobileDrawerProps {
  isOpen: boolean;
  pathname: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onOpenDemoModal: () => void;
}

function isLinkActive(pathname: string, href: string, prefix?: string): boolean {
  if (href === "/") return pathname === "/";
  const base = prefix ?? href;
  return pathname === base || pathname.startsWith(`${base}/`);
}

export function MobileDrawer({
  isOpen,
  pathname,
  triggerRef,
  onClose,
  onOpenDemoModal,
}: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [openAccordion, setOpenAccordion] = useState<MegaMenuId | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useBodyScrollLock(isOpen);

  useFocusTrap({
    isOpen,
    containerRef: drawerRef,
    initialFocusRef: closeButtonRef,
    restoreFocusRef: triggerRef,
    onEscape: onClose,
  });

  useEffect(() => {
    if (!isOpen) {
      setOpenAccordion(null);
    }
  }, [isOpen]);

  const toggleAccordion = (id: MegaMenuId) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const { topNavItems, solutionsMenu, moreMenu } = navigationContent;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={drawerRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={navigationContent.mobileDrawerAriaLabel}
          tabIndex={-1}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col bg-surface text-ink lg:hidden"
        >
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-surface-border px-4 sm:px-6">
            <Link
              href="/"
              onClick={onClose}
              aria-label={`${siteContent.companyName} — Home`}
              className="rounded-control py-1 focus-visible:outline-none"
            >
              <BrandLogo tone="dark" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={navigationContent.closeMenuAriaLabel}
              className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-surface-border text-ink transition-colors hover:bg-surface-muted"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <nav
            aria-label={navigationContent.mobileDrawerAriaLabel}
            className="flex-1 overflow-y-auto px-4 py-4 sm:px-6"
          >
            <ul className="space-y-1">
              {topNavItems.map((item) => {
                if (item.megaMenuId) {
                  const menuId = item.megaMenuId;
                  const isExpanded = openAccordion === menuId;
                  const sectionActive =
                    item.activeMatchPrefix !== undefined &&
                    pathname.startsWith(item.activeMatchPrefix);

                  return (
                    <li key={item.id} className="rounded-control border border-transparent">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`mobile-accordion-${menuId}`}
                        onClick={() => toggleAccordion(menuId)}
                        className={`flex w-full items-center justify-between rounded-control px-3 py-3 text-left text-base font-semibold transition-colors ${
                          sectionActive
                            ? "bg-accent-soft text-accent"
                            : "text-ink hover:bg-surface-muted"
                        }`}
                      >
                        <span>{item.label}</span>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className={`transition-transform duration-150 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>

                      {isExpanded && (
                        <div
                          id={`mobile-accordion-${menuId}`}
                          className="mt-1 space-y-4 rounded-control bg-surface-muted p-3"
                        >
                          {menuId === "solutions" ? (
                            <>
                              <div>
                                <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                  {solutionsMenu.capabilitiesHeading}
                                </p>
                                <ul className="space-y-1">
                                  {solutionsMenu.capabilities.map((cap) => {
                                    const active = pathname === cap.href;
                                    return (
                                      <li key={cap.id}>
                                        <Link
                                          href={cap.href}
                                          onClick={onClose}
                                          aria-current={active ? "page" : undefined}
                                          className={`flex items-start gap-2.5 rounded-control p-2 transition-colors ${
                                            active
                                              ? "bg-accent-soft text-accent"
                                              : "text-ink hover:bg-surface"
                                          }`}
                                        >
                                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-control border border-surface-border bg-surface text-primary">
                                            <NavIcon name={cap.icon} className="h-3.5 w-3.5" />
                                          </span>
                                          <span className="min-w-0 flex-1">
                                            <span className="block text-sm font-semibold">
                                              {cap.title}
                                            </span>
                                            <span className="block text-xs text-ink-muted">
                                              {cap.description}
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>

                              <div>
                                <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                  {solutionsMenu.industriesHeading}
                                </p>
                                <ul className="space-y-1">
                                  {solutionsMenu.industries.map((ind) => {
                                    const active = pathname === ind.href;
                                    return (
                                      <li key={ind.id}>
                                        <Link
                                          href={ind.href}
                                          onClick={onClose}
                                          aria-current={active ? "page" : undefined}
                                          className={`flex items-start gap-2.5 rounded-control p-2 transition-colors ${
                                            active
                                              ? "bg-accent-soft text-accent"
                                              : "text-ink hover:bg-surface"
                                          }`}
                                        >
                                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-control border border-surface-border bg-surface text-primary">
                                            <NavIcon name={ind.icon} className="h-3.5 w-3.5" />
                                          </span>
                                          <span className="min-w-0 flex-1">
                                            <span className="block text-sm font-semibold">
                                              {ind.title}
                                            </span>
                                            <span className="block text-xs text-ink-muted">
                                              {ind.description}
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>

                              <Link
                                href={solutionsMenu.overviewLink.href}
                                onClick={onClose}
                                className="inline-flex w-full items-center justify-center rounded-control border border-surface-border bg-surface px-3 py-2 text-sm font-semibold text-accent"
                              >
                                {solutionsMenu.overviewLink.label}
                              </Link>
                            </>
                          ) : (
                            <>
                              <div>
                                <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                  {moreMenu.technologiesHeading}
                                </p>
                                <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                                  {moreMenu.technologies.map((tech) => {
                                    const active = pathname === tech.href;
                                    return (
                                      <li key={tech.id}>
                                        <Link
                                          href={tech.href}
                                          onClick={onClose}
                                          aria-current={active ? "page" : undefined}
                                          className={`block truncate rounded-control px-2.5 py-2 text-xs font-medium ${
                                            active
                                              ? "bg-accent-soft font-semibold text-accent"
                                              : "text-ink hover:bg-surface"
                                          }`}
                                        >
                                          {tech.label}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                                <Link
                                  href={moreMenu.allTechnologiesLink.href}
                                  onClick={onClose}
                                  className="mt-2 inline-flex items-center px-2.5 py-1.5 text-sm font-semibold text-accent"
                                >
                                  {moreMenu.allTechnologiesLink.label}
                                </Link>
                              </div>

                              <div className="border-t border-surface-border pt-3">
                                <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                  {moreMenu.industriesHeading}
                                </p>
                                <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                                  {moreMenu.industries.map((ind) => {
                                    const active = pathname === ind.href;
                                    return (
                                      <li key={ind.id}>
                                        <Link
                                          href={ind.href}
                                          onClick={onClose}
                                          aria-current={active ? "page" : undefined}
                                          className={`block truncate rounded-control px-2.5 py-2 text-xs font-medium ${
                                            active
                                              ? "bg-accent-soft font-semibold text-accent"
                                              : "text-ink hover:bg-surface"
                                          }`}
                                        >
                                          {ind.label}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                                <Link
                                  href={moreMenu.allIndustriesLink.href}
                                  onClick={onClose}
                                  className="mt-2 inline-flex items-center px-2.5 py-1.5 text-sm font-semibold text-accent"
                                >
                                  {moreMenu.allIndustriesLink.label}
                                </Link>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </li>
                  );
                }

                const href = item.href ?? "/";
                const active = isLinkActive(pathname, href, item.activeMatchPrefix);

                return (
                  <li key={item.id}>
                    <Link
                      href={href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-control px-3 py-3 text-base font-semibold transition-colors ${
                        active
                          ? "bg-accent-soft text-accent"
                          : "text-ink hover:bg-surface-muted"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 border-t border-surface-border p-4 sm:px-6">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDemoModal();
              }}
              className="w-full rounded-control bg-accent px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {navigationContent.ctaLabel}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
