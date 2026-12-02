"use client";

import { useState, type FormEvent } from "react";
import { siteContent } from "@/content/site";
import { contactContent } from "@/content/home/contact";
import { servicesContent } from "@/content/home/services";
import { isConfirmedValue } from "@/lib/utils/placeholders";
import {
  contactFormSchema,
  type ContactFormErrors,
  type ContactFormInput,
} from "@/lib/validation/contactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { Toast, type ToastState } from "@/components/ui/Toast";

interface ContactSectionProps {
  showSectionHeading?: boolean;
}

const INITIAL_FORM: ContactFormInput = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  companyWebsite: "",
};

export function ContactSection({ showSectionHeading = true }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const hasPhone = isConfirmedValue(siteContent.contact.phone);
  const hasEmail = isConfirmedValue(siteContent.contact.email);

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

      setValues(INITIAL_FORM);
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

  const { details, form } = contactContent;

  return (
    <section
      id="contact"
      aria-labelledby={showSectionHeading ? "contact-heading" : undefined}
      aria-label={showSectionHeading ? undefined : contactContent.heading}
      className={`bg-surface ${showSectionHeading ? "py-16 lg:py-24" : "pb-16 pt-6 lg:pb-24"}`}
    >
      <div className="mx-auto max-w-container px-4 sm:px-6">
        {showSectionHeading && (
          <SectionHeading
            id="contact-heading"
            eyebrow={contactContent.eyebrow}
            heading={contactContent.heading}
            subtitle={contactContent.subtitle}
          />
        )}

        <div
          className={`${showSectionHeading ? "mt-12" : ""} grid grid-cols-1 gap-8 lg:grid-cols-12`}
        >
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 rounded-card border border-surface-border bg-surface-muted p-6">
              <div className="flex items-start gap-3">
                <SiteIcon name="map-pin" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {details.addressLabel}
                  </h3>
                  <address className="mt-1 not-italic text-sm leading-relaxed text-primary">
                    {siteContent.contact.address}
                  </address>
                  <a
                    href={siteContent.contact.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-semibold text-accent hover:text-accent-hover"
                  >
                    {details.openMapLabel}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-surface-border pt-4">
                <SiteIcon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {details.phoneLabel}
                  </h3>
                  {hasPhone ? (
                    <a
                      href={`tel:${siteContent.contact.phone.replace(/[^\d+]/g, "")}`}
                      className="mt-1 inline-block text-sm font-medium text-primary hover:text-accent"
                    >
                      {siteContent.contact.phone}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-primary">{siteContent.contact.phone}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-surface-border pt-4">
                <SiteIcon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {details.emailLabel}
                  </h3>
                  {hasEmail ? (
                    <a
                      href={`mailto:${siteContent.contact.email}`}
                      className="mt-1 inline-block break-all text-sm font-medium text-primary hover:text-accent"
                    >
                      {siteContent.contact.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-primary">{siteContent.contact.email}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden rounded-card border border-surface-border bg-surface-muted shadow-card">
              <iframe
                title={details.mapTitle}
                src={siteContent.contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <div className="rounded-card border border-surface-border bg-surface p-6 shadow-card sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company-website">Company Website</label>
                <input
                  id="contact-company-website"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.companyWebsite}
                  onChange={(e) => updateField("companyWebsite", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-ink"
                  >
                    {form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={form.namePlaceholder}
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink focus:border-accent"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-ink"
                  >
                    {form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={form.emailPlaceholder}
                    value={values.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink focus:border-accent"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-semibold text-ink"
                  >
                    {form.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder={form.phonePlaceholder}
                    value={values.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink focus:border-accent"
                  />
                  {errors.phone && (
                    <p
                      id="contact-phone-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-ink"
                  >
                    {form.serviceLabel}
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => updateField("service", e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? "contact-service-error" : undefined
                    }
                    className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink focus:border-accent"
                  >
                    <option value="">{form.servicePlaceholder}</option>
                    {servicesContent.items.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p
                      id="contact-service-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-ink"
                >
                  {form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder={form.messagePlaceholder}
                  value={values.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="mt-1.5 w-full resize-y rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink focus:border-accent"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1 text-xs text-red-700"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-control bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? form.submittingLabel : form.submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </section>
  );
}
