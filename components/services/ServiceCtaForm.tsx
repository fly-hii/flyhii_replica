"use client";

import { useState, type FormEvent } from "react";
import { siteContent } from "@/content/site";
import { contactContent } from "@/content/home/contact";
import type { ServiceDetail } from "@/content/services";
import { isConfirmedValue } from "@/lib/utils/placeholders";
import {
  contactFormSchema,
  type ContactFormErrors,
  type ContactFormInput,
} from "@/lib/validation/contactForm";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { Toast, type ToastState } from "@/components/ui/Toast";

interface ServiceCtaFormProps {
  service: ServiceDetail;
}

export function ServiceCtaForm({ service }: ServiceCtaFormProps) {
  const [values, setValues] = useState<ContactFormInput>({
    name: "",
    email: "",
    phone: "",
    service: service.title,
    message: "",
    companyWebsite: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const hasEmail = isConfirmedValue(siteContent.contact.email);
  const hasPhone = isConfirmedValue(siteContent.contact.phone);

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
        service: service.title,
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
      id="service-inquiry-form"
      aria-labelledby="service-inquiry-heading"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="grid gap-10 rounded-card border border-surface-border bg-primary p-6 text-white shadow-panel sm:p-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-blue-300">
              Start a Conversation
            </p>
            <h2
              id="service-inquiry-heading"
              className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {service.inquiryCta.heading}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {service.inquiryCta.subtitle}
            </p>

            <div className="space-y-3 border-t border-white/15 pt-5 text-sm text-slate-200">
              {hasEmail && (
                <div className="flex items-center gap-2.5">
                  <SiteIcon name="mail" className="h-4 w-4 text-blue-300" />
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="hover:underline"
                  >
                    {siteContent.contact.email}
                  </a>
                </div>
              )}
              {hasPhone && (
                <div className="flex items-center gap-2.5">
                  <SiteIcon name="phone" className="h-4 w-4 text-blue-300" />
                  <a
                    href={`tel:${siteContent.contact.phone.replace(/[^\d+]/g, "")}`}
                    className="hover:underline"
                  >
                    {siteContent.contact.phone}
                  </a>
                </div>
              )}
              <div className="flex items-start gap-2.5">
                <SiteIcon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                <span>{siteContent.contact.address}</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-card bg-surface p-6 text-ink lg:col-span-7"
          >
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="service-companyWebsite">Company Website</label>
              <input
                id="service-companyWebsite"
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
                  htmlFor="service-form-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Full Name *
                </label>
                <input
                  id="service-form-name"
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
                  htmlFor="service-form-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Work Email *
                </label>
                <input
                  id="service-form-email"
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
                  htmlFor="service-form-phone"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="service-form-phone"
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
                  htmlFor="service-form-interest"
                  className="block text-xs font-semibold uppercase tracking-wide text-primary"
                >
                  Service Area *
                </label>
                <input
                  id="service-form-interest"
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
                htmlFor="service-form-message"
                className="block text-xs font-semibold uppercase tracking-wide text-primary"
              >
                Project Context *
              </label>
              <textarea
                id="service-form-message"
                name="message"
                rows={4}
                required
                value={values.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder={`Tell us about your ${service.title} goals, systems, and timeline...`}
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
              {isSubmitting ? "Sending..." : `Request ${service.shortTitle} Consultation`}
            </button>
          </form>
        </div>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </section>
  );
}
