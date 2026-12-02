"use client";

import { useState, type FormEvent } from "react";
import { contactContent } from "@/content/home/contact";
import { solutionsSharedContent } from "@/content/solutions/shared";
import type { SolutionDetail } from "@/content/solutions/types";
import {
  contactFormSchema,
  type ContactFormErrors,
  type ContactFormInput,
} from "@/lib/validation/contactForm";
import { Toast, type ToastState } from "@/components/ui/Toast";

interface SolutionDemoFormProps {
  solution: SolutionDetail;
}

export function SolutionDemoForm({ solution }: SolutionDemoFormProps) {
  const { demoForm } = solutionsSharedContent;
  const serviceValue = `Solution Demo: ${solution.title}`;

  const [values, setValues] = useState<ContactFormInput>({
    name: "",
    email: "",
    phone: "",
    service: serviceValue,
    message: "",
    companyWebsite: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const updateField = (field: keyof ContactFormInput, value: string) => {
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

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: ContactFormErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          typeof key === "string" &&
          key !== "companyWebsite" &&
          !(key in nextErrors)
        ) {
          nextErrors[key as keyof ContactFormErrors] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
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
          message: data.message ?? contactContent.form.toasts.genericErrorMessage,
        });
        return;
      }

      setValues({
        name: "",
        email: "",
        phone: "",
        service: serviceValue,
        message: "",
        companyWebsite: "",
      });
      setToast({
        type: "success",
        message: data.message ?? contactContent.form.toasts.successMessage,
      });
    } catch {
      setToast({
        type: "error",
        message: contactContent.form.toasts.genericErrorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="solution-demo-form"
      aria-labelledby="solution-form-heading"
      className="bg-surface-muted py-16 lg:py-20"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-card border border-surface-border bg-surface p-6 shadow-panel sm:p-10">
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
            {demoForm.eyebrow}
          </p>
          <h2
            id="solution-form-heading"
            className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl"
          >
            {demoForm.headingPrefix} {solution.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {demoForm.subtitle}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="solution-companyWebsite">Company Website</label>
              <input
                id="solution-companyWebsite"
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
                  htmlFor="solution-form-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Full Name *
                </label>
                <input
                  id="solution-form-name"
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
                  htmlFor="solution-form-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Work Email *
                </label>
                <input
                  id="solution-form-email"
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
                  htmlFor="solution-form-phone"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="solution-form-phone"
                  name="phone"
                  type="tel"
                  required
                  value={values.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  aria-invalid={Boolean(errors.phone)}
                  className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="solution-form-solution"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Solution Track *
                </label>
                <input
                  id="solution-form-solution"
                  name="service"
                  type="text"
                  required
                  value={values.service}
                  onChange={(e) => updateField("service", e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  className="mt-1.5 w-full rounded-control border border-surface-border bg-surface-muted px-3.5 py-2.5 text-sm font-medium text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
                {errors.service && (
                  <p className="mt-1 text-xs text-red-700">{errors.service}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="solution-form-message"
                className="block text-xs font-semibold uppercase tracking-wide text-primary"
              >
                Workflow Context *
              </label>
              <textarea
                id="solution-form-message"
                name="message"
                rows={4}
                required
                value={values.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder={`Describe the volume, document formats, or target APIs for ${solution.title}...`}
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-700">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Submitting..."
                : `${demoForm.submitPrefix} ${solution.title}`}
            </button>
          </form>
        </div>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </section>
  );
}
