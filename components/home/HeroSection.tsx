"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { heroContent } from "@/content/home/hero";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const shouldReduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || heroContent.rotatingWords.length <= 1) return;

    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroContent.rotatingWords.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const activeWord =
    heroContent.rotatingWords[wordIndex] ?? heroContent.rotatingWords[0];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-surface-muted via-accent-soft/40 to-surface pb-16 pt-28 sm:pt-32 lg:pb-24"
    >
      <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Link
            href={heroContent.badge.href}
            className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            <span>{heroContent.badge.label}</span>
          </Link>

          <h1
            id="hero-heading"
            className="mt-6 font-heading text-3xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            {heroContent.h1}
          </h1>

          <div
            aria-hidden="true"
            className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink-muted"
          >
            <span>{heroContent.rotatingLabelPrefix}</span>
            <span className="inline-flex min-w-[96px] items-center justify-center rounded-control border border-surface-border bg-surface px-2.5 py-1 text-accent shadow-sm">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeWord}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                >
                  {activeWord}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {heroContent.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={(e) => openDemoModal(e.currentTarget)}
              className="rounded-control bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-accent-hover"
            >
              {heroContent.primaryCtaLabel}
            </button>
            <Link
              href={heroContent.secondaryCta.href}
              className="rounded-control border border-surface-border bg-surface px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
            >
              {heroContent.secondaryCta.label}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {heroContent.socialHeading}
            </span>
            <SocialLinks />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card border border-surface-border bg-surface p-4 shadow-panel">
            {heroContent.media.imageSrc ? (
              <Image
                src={heroContent.media.imageSrc}
                alt={heroContent.media.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center rounded-control border border-dashed border-surface-border bg-gradient-to-br from-primary/5 via-accent-soft to-surface-muted p-6 text-center">
                <div
                  aria-hidden="true"
                  className="mb-4 grid grid-cols-3 gap-2 opacity-60"
                >
                  <span className="h-8 w-8 rounded-control bg-primary/15" />
                  <span className="h-8 w-8 rounded-control bg-accent/20" />
                  <span className="h-8 w-8 rounded-control bg-primary/10" />
                </div>
                <p className="text-sm font-semibold text-primary">
                  {heroContent.media.placeholderLabel}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {heroContent.media.imageAlt}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
