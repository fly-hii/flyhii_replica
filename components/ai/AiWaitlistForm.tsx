"use client";

import { useState, type FormEvent } from "react";
import { aiPageContent } from "@/content/ai";
import { siteContent } from "@/content/site";
import {
  aiWaitlistSchema,
  type AiWaitlistErrors,
  type AiWaitlistInput,
} from "@/lib/validation/aiWaitlist";
import { Toast, type ToastState } from "@/components/ui/Toast";

const INITIAL_STATE: AiWaitlistInput = {
  name: "",
  email: "",
  company: "",
  role: "",
  useCase: "",
  companyWebsite: "",
};

export function AiWaitlistForm() {
  const { waitlist } = aiPageContent;
  const [values, setValues] = useState<AiWaitlistInput>(INITIAL_STATE);
  const [errors, setErrors] = useState<AiWaitlistErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const updateField = (field: keyof AiWaitlistInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== "companyWebsite" && errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = aiWaitlistSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: AiWaitlistErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          typeof key === "string" &&
          key !== "companyWebsite" &&
          !(key in nextErrors)
        ) {
          nextErrors[key as keyof AiWaitlistErrors] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/ai-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setToast({
          type: "error",
          message:
            data.message ??
            `Unable to submit right now. Please contact ${siteContent.contact.email}.`,
        });
        return;
      }

      setValues(INITIAL_STATE);
      setToast({
        type: "success",
        message:
          data.message ?? "Your Flyhii AI waitlist request has been recorded.",
      });
    } catch {
      setToast({
        type: "error",
        message: `Network error. Please reach us directly at ${siteContent.contact.email}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="flyhii-ai-waitlist"
      aria-labelledby="ai-waitlist-heading"
      className="bg-surface-muted py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-card border border-surface-border bg-surface p-6 shadow-panel sm:p-10">
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
            {waitlist.eyebrow}
          </p>
          <h2
            id="ai-waitlist-heading"
            className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl"
          >
            {waitlist.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {waitlist.subtitle}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="ai-companyWebsite">Company Website</label>
              <input
                id="ai-companyWebsite"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.companyWebsite}
                onChange={(e) => updateField("companyWebsite", e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="ai-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Full Name *
                </label>
                <input
                  id="ai-name"
                  name="name"
                  type="text"
                  required
                  value={values.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ai-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Work Email *
                </label>
                <input
                  id="ai-email"
                  name="email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="ai-company"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Company / Organization *
                </label>
                <input
                  id="ai-company"
                  name="company"
                  type="text"
                  required
                  value={values.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  placeholder="Organization name"
                  aria-invalid={Boolean(errors.company)}
                  className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-red-700">{errors.company}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ai-role"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Role / Title *
                </label>
                <input
                  id="ai-role"
                  name="role"
                  type="text"
                  required
                  value={values.role}
                  onChange={(e) => updateField("role", e.target.value)}
                  placeholder="e.g. CTO, Head of Operations"
                  aria-invalid={Boolean(errors.role)}
                  className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
                {errors.role && (
                  <p className="mt-1 text-xs text-red-700">{errors.role}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="ai-usecase"
                className="block text-xs font-semibold uppercase tracking-wide text-primary"
              >
                Intended Workflow &amp; Systems *
              </label>
              <textarea
                id="ai-usecase"
                name="useCase"
                rows={4}
                required
                value={values.useCase}
                onChange={(e) => updateField("useCase", e.target.value)}
                placeholder="Share the documents, workflows, or security constraints you want Flyhii AI to address..."
                aria-invalid={Boolean(errors.useCase)}
                className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              {errors.useCase && (
                <p className="mt-1 text-xs text-red-700">{errors.useCase}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : waitlist.submitLabel}
            </button>
          </form>
        </div>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </section>
  );
}
