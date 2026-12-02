"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { JobPosting } from "@/content/jobs";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";

interface RoleDetailDrawerProps {
  role: JobPosting | null;
  onClose: () => void;
  onApply: (role: JobPosting) => void;
}

export function RoleDetailDrawer({
  role,
  onClose,
  onApply,
}: RoleDetailDrawerProps) {
  const isOpen = role !== null;
  const shouldReduceMotion = useReducedMotion();
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(isOpen);
  useFocusTrap({
    isOpen,
    containerRef: drawerRef,
    initialFocusRef: closeButtonRef,
    onEscape: onClose,
  });

  return (
    <AnimatePresence>
      {role && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-primary/60 backdrop-blur-[2px]"
          />

          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="role-drawer-title"
            tabIndex={-1}
            initial={shouldReduceMotion ? { opacity: 1 } : { x: "100%" }}
            animate={{ x: 0, opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col bg-surface shadow-panel focus:outline-none"
          >
            <div className="flex items-start justify-between gap-4 border-b border-surface-border px-6 py-5">
              <div>
                <p className="font-heading text-xs font-semibold uppercase tracking-wider text-accent">
                  {role.department}
                </p>
                <h2
                  id="role-drawer-title"
                  className="mt-1 font-heading text-xl font-bold text-primary"
                >
                  {role.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close role details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-surface-border text-sm font-bold text-ink hover:border-accent hover:text-accent"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              <div className="flex flex-wrap gap-2 text-xs font-medium text-primary">
                <span className="rounded-full bg-surface-muted px-3 py-1">
                  Location: {role.location}
                </span>
                <span className="rounded-full bg-surface-muted px-3 py-1">
                  Type: {role.type}
                </span>
                <span className="rounded-full bg-surface-muted px-3 py-1">
                  Experience: {role.experience}
                </span>
              </div>

              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary">
                  Role Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {role.summary}
                </p>
              </div>

              {role.responsibilities.length > 0 && (
                <div>
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary">
                    Key Responsibilities
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                    {role.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {role.requirements.length > 0 && (
                <div>
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary">
                    Requirements
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                    {role.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="border-t border-surface-border px-6 py-4">
              <button
                type="button"
                onClick={() => onApply(role)}
                className="inline-flex w-full items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Apply for {role.title}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
