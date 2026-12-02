"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { demoModalContent } from "@/content/demoModal";
import {
  demoBookingSchema,
  type DemoBookingErrors,
  type DemoBookingInput,
} from "@/lib/validation/demoBooking";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";

interface ScheduleDemoModalProps {
  isOpen: boolean;
  restoreFocusRef?: RefObject<HTMLElement | null>;
  onClose: () => void;
}

const INITIAL_VALUES: DemoBookingInput = {
  name: "",
  email: "",
  phone: "",
  preferredDateTime: "",
  message: "",
};

type SubmitOutcome =
  | { status: "idle" }
  | { status: "unconfigured"; submittedData: DemoBookingInput }
  | { status: "success"; submittedData: DemoBookingInput }
  | { status: "error"; message: string };

export function ScheduleDemoModal({
  isOpen,
  restoreFocusRef,
  onClose,
}: ScheduleDemoModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const subtitleId = useId();
  const shouldReduceMotion = useReducedMotion();

  const [values, setValues] = useState<DemoBookingInput>(INITIAL_VALUES);
  const [errors, setErrors] = useState<DemoBookingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmitOutcome>({ status: "idle" });

  useBodyScrollLock(isOpen);

  useFocusTrap({
    isOpen,
    containerRef: modalRef,
    initialFocusRef: nameInputRef,
    restoreFocusRef,
    onEscape: onClose,
  });

  useEffect(() => {
    if (!isOpen) {
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const handleFieldChange = (field: keyof DemoBookingInput, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = demoBookingSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: DemoBookingErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in nextErrors)) {
          nextErrors[key as keyof DemoBookingInput] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const endpoint = demoModalContent.submitEndpoint.trim();
      const isPlaceholderEndpoint = !endpoint || endpoint.startsWith("[CONFIRM:");

      if (isPlaceholderEndpoint) {
        setOutcome({ status: "unconfigured", submittedData: parsed.data });
        return;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          service: "Scheduled Demo Call",
          message: `Preferred Date & Time: ${parsed.data.preferredDateTime}\n\n${parsed.data.message}`,
          companyWebsite: "",
        }),
      });

      const resultJson = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (resultJson.code === "EMAIL_NOT_CONFIGURED") {
        setOutcome({ status: "unconfigured", submittedData: parsed.data });
        return;
      }

      if (!response.ok || !resultJson.ok) {
        throw new Error(resultJson.message || "Request failed");
      }

      setOutcome({ status: "success", submittedData: parsed.data });
    } catch {
      setOutcome({ status: "error", message: demoModalContent.feedback.errorNotice });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setOutcome({ status: "idle" });
  };

  const { fields, actions, feedback } = demoModalContent;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={subtitleId}
            tabIndex={-1}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: "easeOut" }}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-card border border-surface-border bg-surface p-6 text-ink shadow-panel"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id={titleId} className="font-heading text-xl font-bold text-primary">
                  {demoModalContent.title}
                </h2>
                <p id={subtitleId} className="mt-1 text-sm text-ink-muted">
                  {demoModalContent.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={demoModalContent.closeAriaLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-surface-border text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {outcome.status === "success" || outcome.status === "unconfigured" ? (
              <div className="mt-6 space-y-4 rounded-control border border-surface-border bg-surface-muted p-4">
                <h3 className="font-heading text-base font-semibold text-primary">
                  {outcome.status === "success"
                    ? feedback.successTitle
                    : feedback.unconfiguredEndpointTitle}
                </h3>
                <p className="text-sm text-ink-muted">
                  {outcome.status === "success"
                    ? feedback.successNotice
                    : feedback.unconfiguredEndpointNotice}
                </p>
                <dl className="space-y-1 border-t border-surface-border pt-3 text-xs text-ink-muted">
                  <div>
                    <dt className="inline font-semibold text-ink">Name: </dt>
                    <dd className="inline">{outcome.submittedData.name}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-ink">Email: </dt>
                    <dd className="inline">{outcome.submittedData.email}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-ink">Phone: </dt>
                    <dd className="inline">{outcome.submittedData.phone}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-ink">Preferred Time: </dt>
                    <dd className="inline">{outcome.submittedData.preferredDateTime}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-control border border-surface-border bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-surface-muted"
                  >
                    {actions.resetLabel}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-control bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
                  >
                    {actions.cancelLabel}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {outcome.status === "error" && (
                  <p
                    role="alert"
                    className="rounded-control border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                  >
                    {outcome.message}
                  </p>
                )}

                <div>
                  <label htmlFor="demo-name" className="block text-sm font-semibold text-ink">
                    {fields.name.label}
                  </label>
                  <input
                    ref={nameInputRef}
                    id="demo-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={fields.name.placeholder}
                    value={values.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "demo-name-error" : undefined}
                    className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
                  />
                  {errors.name && (
                    <p id="demo-name-error" role="alert" className="mt-1 text-xs text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-email" className="block text-sm font-semibold text-ink">
                      {fields.email.label}
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder={fields.email.placeholder}
                      value={values.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "demo-email-error" : undefined}
                      className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
                    />
                    {errors.email && (
                      <p id="demo-email-error" role="alert" className="mt-1 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="demo-phone" className="block text-sm font-semibold text-ink">
                      {fields.phone.label}
                    </label>
                    <input
                      id="demo-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={fields.phone.placeholder}
                      value={values.phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "demo-phone-error" : undefined}
                      className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
                    />
                    {errors.phone && (
                      <p id="demo-phone-error" role="alert" className="mt-1 text-xs text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-datetime" className="block text-sm font-semibold text-ink">
                    {fields.preferredDateTime.label}
                  </label>
                  <input
                    id="demo-datetime"
                    name="preferredDateTime"
                    type="datetime-local"
                    value={values.preferredDateTime}
                    onChange={(e) => handleFieldChange("preferredDateTime", e.target.value)}
                    aria-invalid={Boolean(errors.preferredDateTime)}
                    aria-describedby={
                      errors.preferredDateTime
                        ? "demo-datetime-error"
                        : "demo-datetime-helper"
                    }
                    className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink focus:border-accent"
                  />
                  <p id="demo-datetime-helper" className="mt-1 text-xs text-ink-muted">
                    {fields.preferredDateTime.helperText}
                  </p>
                  {errors.preferredDateTime && (
                    <p
                      id="demo-datetime-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {errors.preferredDateTime}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="demo-message" className="block text-sm font-semibold text-ink">
                    {fields.message.label}
                  </label>
                  <textarea
                    id="demo-message"
                    name="message"
                    rows={3}
                    placeholder={fields.message.placeholder}
                    value={values.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "demo-message-error" : undefined}
                    className="mt-1.5 w-full resize-y rounded-control border border-surface-border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
                  />
                  {errors.message && (
                    <p id="demo-message-error" role="alert" className="mt-1 text-xs text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-control border border-surface-border px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted"
                  >
                    {actions.cancelLabel}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-control bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? actions.submittingLabel : actions.submitLabel}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
