"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  navigationContent,
  type MegaMenuId,
  type MoreLinkItem,
  type SolutionMegaItem,
} from "@/content/navigation";
import { NavIcon } from "@/components/ui/NavIcon";

interface DesktopMegaMenuProps {
  activeMenu: MegaMenuId | null;
  pathname: string;
  focusFirstOnOpen: boolean;
  onConsumeFocusFirst: () => void;
  onClose: (restoreFocus?: boolean) => void;
  onCancelHoverClose: () => void;
  onScheduleHoverClose: () => void;
}

function isRouteActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopMegaMenu({
  activeMenu,
  pathname,
  focusFirstOnOpen,
  onConsumeFocusFirst,
  onClose,
  onCancelHoverClose,
  onScheduleHoverClose,
}: DesktopMegaMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeMenu || !focusFirstOnOpen) return;

    const frame = window.requestAnimationFrame(() => {
      const links = panelRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]");
      links?.[0]?.focus();
      onConsumeFocusFirst();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeMenu, focusFirstOnOpen, onConsumeFocusFirst]);

  const handlePanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose(true);
      return;
    }

    const links = Array.from(
      panelRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []
    );
    if (links.length === 0) return;

    const currentIndex = links.findIndex((link) => link === document.activeElement);
    if (currentIndex === -1) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      links[(currentIndex + 1) % links.length].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (currentIndex === 0) {
        onClose(true);
      } else {
        links[currentIndex - 1].focus();
      }
    } else if (event.key === "Home") {
      event.preventDefault();
      links[0].focus();
    } else if (event.key === "End") {
      event.preventDefault();
      links[links.length - 1].focus();
    }
  };

  const { solutionsMenu, moreMenu } = navigationContent;

  return (
    <AnimatePresence>
      {activeMenu && (
        <motion.div
          key={activeMenu}
          id={`desktop-megamenu-${activeMenu}`}
          ref={panelRef}
          role="region"
          aria-label={
            activeMenu === "solutions" ? solutionsMenu.ariaLabel : moreMenu.ariaLabel
          }
          onMouseEnter={onCancelHoverClose}
          onMouseLeave={onScheduleHoverClose}
          onKeyDown={handlePanelKeyDown}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: "easeOut" }}
          className="absolute inset-x-0 top-full z-40 hidden pt-2 lg:block"
        >
          <div className="mx-auto max-w-container px-6">
            <div className="max-h-[calc(100vh-6rem)] overflow-y-auto rounded-card border border-surface-border bg-surface p-6 text-ink shadow-panel">
              {activeMenu === "solutions" ? (
                <SolutionsMegaContent
                  pathname={pathname}
                  onSelectItem={() => onClose(false)}
                />
              ) : (
                <MoreMegaContent
                  pathname={pathname}
                  onSelectItem={() => onClose(false)}
                />
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SolutionsMegaContent({
  pathname,
  onSelectItem,
}: {
  pathname: string;
  onSelectItem: () => void;
}) {
  const { solutionsMenu } = navigationContent;

  const renderColumn = (heading: string, items: SolutionMegaItem[]) => (
    <div>
      <h2 className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
        {heading}
      </h2>
      <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {items.map((item) => {
          const active = isRouteActive(pathname, item.href);
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                onClick={onSelectItem}
                aria-current={active ? "page" : undefined}
                className={`group flex items-start gap-3 rounded-control p-2.5 transition-colors ${
                  active
                    ? "bg-accent-soft text-accent"
                    : "text-ink hover:bg-surface-muted focus-visible:bg-surface-muted"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-control border transition-colors ${
                    active
                      ? "border-accent/30 bg-surface text-accent"
                      : "border-surface-border bg-surface-muted text-primary group-hover:border-accent/30 group-hover:text-accent"
                  }`}
                >
                  <NavIcon name={item.icon} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold leading-tight">
                    {item.title}
                  </span>
                  <span className="mt-1 block truncate text-xs text-ink-muted">
                    {item.description}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-8 divide-x divide-surface-border">
        <div className="pr-2">
          {renderColumn(solutionsMenu.capabilitiesHeading, solutionsMenu.capabilities)}
        </div>
        <div className="pl-6">
          {renderColumn(solutionsMenu.industriesHeading, solutionsMenu.industries)}
        </div>
      </div>
      <div className="flex items-center justify-end border-t border-surface-border pt-3">
        <Link
          href={solutionsMenu.overviewLink.href}
          onClick={onSelectItem}
          aria-current={
            pathname === solutionsMenu.overviewLink.href ? "page" : undefined
          }
          className="inline-flex items-center rounded-control px-3 py-1.5 text-sm font-semibold text-accent transition-colors hover:bg-accent-soft hover:text-accent-hover"
        >
          {solutionsMenu.overviewLink.label}
        </Link>
      </div>
    </div>
  );
}

function MoreMegaContent({
  pathname,
  onSelectItem,
}: {
  pathname: string;
  onSelectItem: () => void;
}) {
  const { moreMenu } = navigationContent;

  const renderMoreLink = (item: MoreLinkItem) => {
    const active = isRouteActive(pathname, item.href);
    return (
      <li key={item.id}>
        <Link
          href={item.href}
          onClick={onSelectItem}
          aria-current={active ? "page" : undefined}
          className={`block truncate rounded-control px-2.5 py-1.5 text-xs font-medium transition-colors ${
            active
              ? "bg-accent-soft font-semibold text-accent"
              : "text-ink hover:bg-surface-muted hover:text-accent"
          }`}
        >
          {item.label}
        </Link>
      </li>
    );
  };

  return (
    <div className="grid grid-cols-12 gap-6 divide-x divide-surface-border">
      <div className="col-span-7 flex flex-col justify-between pr-2">
        <div>
          <h2 className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {moreMenu.technologiesHeading}
          </h2>
          <ul className="grid grid-cols-3 gap-x-2 gap-y-1">
            {moreMenu.technologies.map(renderMoreLink)}
          </ul>
        </div>
        <div className="mt-4 border-t border-surface-border pt-3">
          <Link
            href={moreMenu.allTechnologiesLink.href}
            onClick={onSelectItem}
            aria-current={
              pathname === moreMenu.allTechnologiesLink.href ? "page" : undefined
            }
            className="inline-flex items-center rounded-control px-2.5 py-1.5 text-sm font-semibold text-accent transition-colors hover:bg-accent-soft hover:text-accent-hover"
          >
            {moreMenu.allTechnologiesLink.label}
          </Link>
        </div>
      </div>

      <div className="col-span-5 flex flex-col justify-between pl-6">
        <div>
          <h2 className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {moreMenu.industriesHeading}
          </h2>
          <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
            {moreMenu.industries.map(renderMoreLink)}
          </ul>
        </div>
        <div className="mt-4 border-t border-surface-border pt-3">
          <Link
            href={moreMenu.allIndustriesLink.href}
            onClick={onSelectItem}
            aria-current={
              pathname === moreMenu.allIndustriesLink.href ? "page" : undefined
            }
            className="inline-flex items-center rounded-control px-2.5 py-1.5 text-sm font-semibold text-accent transition-colors hover:bg-accent-soft hover:text-accent-hover"
          >
            {moreMenu.allIndustriesLink.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
