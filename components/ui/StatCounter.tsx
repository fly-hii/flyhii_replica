"use client";

import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number | string;
  suffix?: string;
  label: string;
}

export function StatCounter({ value, suffix = "", label }: StatCounterProps) {
  const isNumeric = typeof value === "number" && Number.isFinite(value);
  const finalDisplay = isNumeric ? `${value}${suffix}` : String(value);

  // Initial state holds the real final value so SSR HTML never emits a "0+" fallback
  const [displayNumber, setDisplayNumber] = useState<number>(isNumeric ? value : 0);
  const hasAnimatedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isNumeric) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const element = containerRef.current;
    if (!element) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;
        observer.disconnect();

        const target = value;
        const durationMs = 900;
        const start = performance.now();

        const step = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayNumber(Math.round(target * eased));

          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplayNumber(target);
          }
        };

        setDisplayNumber(0);
        rafId = window.requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isNumeric, value]);

  return (
    <div
      ref={containerRef}
      className="rounded-card border border-surface-border bg-surface p-4 shadow-card"
    >
      <div className="font-heading text-2xl font-bold text-primary sm:text-3xl">
        {isNumeric ? (
          <>
            <span className="sr-only">{finalDisplay}</span>
            <span aria-hidden="true">
              {displayNumber}
              {suffix}
            </span>
          </>
        ) : (
          <span className="text-sm font-semibold text-accent">{finalDisplay}</span>
        )}
      </div>
      <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">{label}</p>
    </div>
  );
}
