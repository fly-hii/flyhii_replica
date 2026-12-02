"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationContent, type MegaMenuId } from "@/content/navigation";
import { siteContent } from "@/content/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DesktopMegaMenu } from "@/components/layout/DesktopMegaMenu";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

interface HeaderProps {
  transparentTone?: "light" | "dark";
  overlayHero?: boolean;
}

function isTopNavActive(
  pathname: string,
  href?: string,
  activeMatchPrefix?: string
): boolean {
  if (href === "/") return pathname === "/";
  const prefix = activeMatchPrefix ?? href;
  if (!prefix) return false;
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function Header({
  transparentTone = "light",
  overlayHero = false,
}: HeaderProps) {
  const pathname = usePathname() ?? "/";
  const { openDemoModal } = useDemoModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuId | null>(null);
  const [focusFirstInMenu, setFocusFirstInMenu] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navWrapperRef = useRef<HTMLDivElement>(null);
  const topControlRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const demoTriggerRef = useRef<HTMLButtonElement>(null);
  const lastOpenedMenuRef = useRef<MegaMenuId | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);

  const cancelHoverClose = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const scheduleHoverClose = useCallback(() => {
    cancelHoverClose();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setActiveMegaMenu(null);
      setFocusFirstInMenu(false);
    }, 120);
  }, [cancelHoverClose]);

  const closeMegaMenu = useCallback(
    (restoreFocus = false) => {
      cancelHoverClose();
      const closingMenu = lastOpenedMenuRef.current;
      setActiveMegaMenu(null);
      setFocusFirstInMenu(false);

      if (restoreFocus && closingMenu) {
        const idx = navigationContent.topNavItems.findIndex(
          (item) => item.megaMenuId === closingMenu
        );
        if (idx !== -1) {
          topControlRefs.current[idx]?.focus();
        }
      }
    },
    [cancelHoverClose]
  );

  // Scroll threshold: transparent on top, solid with blur after scrolling > 20px
  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 20);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    closeMegaMenu(false);
    setIsMobileOpen(false);
  }, [pathname, closeMegaMenu]);

  useEffect(() => {
    if (!activeMegaMenu) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        navWrapperRef.current &&
        event.target instanceof Node &&
        !navWrapperRef.current.contains(event.target)
      ) {
        closeMegaMenu(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [activeMegaMenu, closeMegaMenu]);

  useEffect(() => () => cancelHoverClose(), [cancelHoverClose]);

  const openMenu = (menuId: MegaMenuId, moveFocusInside: boolean) => {
    cancelHoverClose();
    lastOpenedMenuRef.current = menuId;
    setActiveMegaMenu(menuId);
    setFocusFirstInMenu(moveFocusInside);
  };

  const handleTriggerKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    index: number,
    megaMenuId?: MegaMenuId
  ) => {
    const total = navigationContent.topNavItems.length;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextIndex = (index + 1) % total;
      const nextItem = navigationContent.topNavItems[nextIndex];
      if (activeMegaMenu && nextItem.megaMenuId) {
        openMenu(nextItem.megaMenuId, false);
      } else if (activeMegaMenu) {
        closeMegaMenu(false);
      }
      topControlRefs.current[nextIndex]?.focus();
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prevIndex = (index - 1 + total) % total;
      const prevItem = navigationContent.topNavItems[prevIndex];
      if (activeMegaMenu && prevItem.megaMenuId) {
        openMenu(prevItem.megaMenuId, false);
      } else if (activeMegaMenu) {
        closeMegaMenu(false);
      }
      topControlRefs.current[prevIndex]?.focus();
      return;
    }

    if (megaMenuId) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        openMenu(megaMenuId, true);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (activeMegaMenu === megaMenuId) {
          closeMegaMenu(false);
        } else {
          openMenu(megaMenuId, true);
        }
      } else if (event.key === "Escape" && activeMegaMenu) {
        event.preventDefault();
        closeMegaMenu(true);
      }
    } else if (event.key === "Escape" && activeMegaMenu) {
      event.preventDefault();
      closeMegaMenu(false);
    }
  };

  const handleNavBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (
      navWrapperRef.current &&
      event.relatedTarget instanceof Node &&
      !navWrapperRef.current.contains(event.relatedTarget)
    ) {
      closeMegaMenu(false);
    }
  };

  const isLightForeground = !isScrolled && transparentTone === "dark";
  const headerSurfaceClass = isScrolled
    ? "border-b border-surface-border/90 bg-surface/90 text-ink shadow-sm backdrop-blur-md"
    : isLightForeground
      ? "border-b border-transparent bg-transparent text-white"
      : "border-b border-transparent bg-transparent text-ink";

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${headerSurfaceClass} ${
          overlayHero && pathname === "/" ? "-mb-20" : ""
        }`}
      >
        <div
          ref={navWrapperRef}
          onBlur={handleNavBlur}
          className="relative mx-auto flex h-20 max-w-container items-center justify-between gap-2 px-4 sm:px-6"
        >
          {/* Left: Brand Logo */}
          <Link
            href="/"
            aria-label={`${siteContent.companyName} — Home`}
            className="shrink-0 rounded-control py-1 focus-visible:outline-none"
          >
            <BrandLogo tone={isLightForeground ? "light" : "dark"} priority />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label={navigationContent.mainNavAriaLabel}
            className="hidden items-center gap-1 lg:flex"
          >
            {navigationContent.topNavItems.map((item, index) => {
              const active = isTopNavActive(
                pathname,
                item.href,
                item.activeMatchPrefix
              );

              if (item.megaMenuId) {
                const menuId = item.megaMenuId;
                const isOpen = activeMegaMenu === menuId;

                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      topControlRefs.current[index] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={`desktop-megamenu-${menuId}`}
                    onMouseEnter={() => openMenu(menuId, false)}
                    onMouseLeave={scheduleHoverClose}
                    onClick={() =>
                      isOpen ? closeMegaMenu(false) : openMenu(menuId, false)
                    }
                    onKeyDown={(e) => handleTriggerKeyDown(e, index, menuId)}
                    className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-control px-3 py-2 text-sm font-semibold transition-colors ${
                      isLightForeground
                        ? active || isOpen
                          ? "bg-white/15 text-white"
                          : "text-white/90 hover:bg-white/10 hover:text-white"
                        : active || isOpen
                          ? "bg-accent-soft text-accent"
                          : "text-ink hover:bg-surface-muted hover:text-accent"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                    {active && (
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 bottom-0.5 h-0.5 rounded-full ${
                          isLightForeground ? "bg-white" : "bg-accent"
                        }`}
                      />
                    )}
                  </button>
                );
              }

              const href = item.href ?? "/";

              return (
                <Link
                  key={item.id}
                  ref={(el) => {
                    topControlRefs.current[index] = el;
                  }}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => closeMegaMenu(false)}
                  onKeyDown={(e) => handleTriggerKeyDown(e, index)}
                  className={`relative whitespace-nowrap rounded-control px-3 py-2 text-sm font-semibold transition-colors ${
                    isLightForeground
                      ? active
                        ? "bg-white/15 text-white"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                      : active
                        ? "bg-accent-soft text-accent"
                        : "text-ink hover:bg-surface-muted hover:text-accent"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-0.5 h-0.5 rounded-full ${
                        isLightForeground ? "bg-white" : "bg-accent"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Schedule a Demo CTA + Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              ref={demoTriggerRef}
              type="button"
              onClick={() => {
                closeMegaMenu(false);
                openDemoModal(demoTriggerRef.current);
              }}
              className="whitespace-nowrap rounded-control bg-accent px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover sm:px-4 sm:py-2.5 sm:text-sm"
            >
              {navigationContent.ctaLabel}
            </button>

            <button
              ref={mobileToggleRef}
              type="button"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={navigationContent.openMenuAriaLabel}
              onClick={() => setIsMobileOpen(true)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-control border transition-colors lg:hidden ${
                isLightForeground
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-surface-border bg-surface text-ink hover:bg-surface-muted"
              }`}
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
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
          </div>

          <DesktopMegaMenu
            activeMenu={activeMegaMenu}
            pathname={pathname}
            focusFirstOnOpen={focusFirstInMenu}
            onConsumeFocusFirst={() => setFocusFirstInMenu(false)}
            onClose={closeMegaMenu}
            onCancelHoverClose={cancelHoverClose}
            onScheduleHoverClose={scheduleHoverClose}
          />
        </div>
      </header>

      <MobileDrawer
        isOpen={isMobileOpen}
        pathname={pathname}
        triggerRef={mobileToggleRef}
        onClose={() => setIsMobileOpen(false)}
        onOpenDemoModal={() => openDemoModal(mobileToggleRef.current)}
      />
    </>
  );
}
