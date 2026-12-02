"use client";

import Link from "next/link";

interface SegmentErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function SegmentErrorPage({ reset }: SegmentErrorProps) {
  return (
    <section
      aria-labelledby="segment-error-heading"
      className="bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-container px-4 text-center sm:px-6">
        <p className="font-heading text-sm font-bold uppercase tracking-widest text-red-700">
          Unexpected Error (500)
        </p>
        <h1
          id="segment-error-heading"
          className="mt-3 font-heading text-3xl font-bold tracking-tight text-primary sm:text-5xl"
        >
          Something Went Wrong
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
          An unexpected error occurred while rendering this page. You can retry the request or return to the homepage.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-control bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-control border border-surface-border bg-surface px-6 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
