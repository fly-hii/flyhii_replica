"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { careersContent } from "@/content/jobs";
import { siteContent } from "@/content/site";
import {
  jobApplicationSchema,
  MAX_RESUME_BYTES,
  validateResumeFileClient,
  type JobApplicationErrors,
} from "@/lib/validation/jobApplication";
import { Toast, type ToastState } from "@/components/ui/Toast";

interface CareerApplicationFormProps {
  selectedRole: { id: string; title: string };
}

export function CareerApplicationForm({
  selectedRole,
}: CareerApplicationFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [roleId, setRoleId] = useState(selectedRole.id);
  const [roleTitle, setRoleTitle] = useState(selectedRole.title);
  const [experienceYears, setExperienceYears] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<JobApplicationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    setRoleId(selectedRole.id);
    setRoleTitle(selectedRole.title);
  }, [selectedRole.id, selectedRole.title]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const picked = event.target.files?.[0] ?? null;
    const fileError = picked ? validateResumeFileClient(picked) : null;
    if (fileError) {
      setResumeFile(null);
      setErrors((prev) => ({ ...prev, resume: fileError }));
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      return;
    }

    setResumeFile(picked);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.resume;
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = jobApplicationSchema.safeParse({
      name,
      email,
      phone,
      roleId,
      roleTitle,
      experienceYears,
      portfolioUrl,
      coverNote,
      companyWebsite,
    });
    const resumeError = validateResumeFileClient(resumeFile);

    if (!parsed.success || resumeError) {
      const nextErrors: JobApplicationErrors = {};
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const key = issue.path[0];
          if (
            typeof key === "string" &&
            key !== "companyWebsite" &&
            !(key in nextErrors)
          ) {
            nextErrors[key as keyof JobApplicationErrors] = issue.message;
          }
        }
      }
      if (resumeError) {
        nextErrors.resume = resumeError;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("name", parsed.data.name);
      payload.append("email", parsed.data.email);
      payload.append("phone", parsed.data.phone);
      payload.append("roleId", parsed.data.roleId);
      payload.append("roleTitle", parsed.data.roleTitle);
      payload.append("experienceYears", parsed.data.experienceYears);
      payload.append("portfolioUrl", parsed.data.portfolioUrl);
      payload.append("coverNote", parsed.data.coverNote);
      payload.append("companyWebsite", parsed.data.companyWebsite);
      if (resumeFile) {
        payload.append("resume", resumeFile);
      }

      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: payload,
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
            `Unable to send application right now. Please email ${siteContent.contact.careersEmail}.`,
        });
        return;
      }

      setName("");
      setEmail("");
      setPhone("");
      setExperienceYears("");
      setPortfolioUrl("");
      setCoverNote("");
      setCompanyWebsite("");
      setResumeFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setToast({
        type: "success",
        message: data.message ?? "Application and PDF resume submitted.",
      });
    } catch {
      setToast({
        type: "error",
        message: `Network error. Please email your PDF resume to ${siteContent.contact.careersEmail}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="careers-application-form"
      className="rounded-card border border-surface-border bg-surface p-6 shadow-panel sm:p-8"
    >
      <div className="border-b border-surface-border pb-4">
        <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
          Submit Application
        </p>
        <h3 className="mt-1 font-heading text-xl font-bold text-primary">
          Applying For: {roleTitle}
        </h3>
        <p className="mt-1 text-xs text-ink-muted">
          Attach your CV strictly as a PDF file up to {MAX_RESUME_BYTES / (1024 * 1024)} MB. Or email{" "}
          <a
            href={`mailto:${siteContent.contact.careersEmail}`}
            className="font-semibold text-accent hover:underline"
          >
            {siteContent.contact.careersEmail}
          </a>
          .
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="careers-companyWebsite">Company Website</label>
          <input
            id="careers-companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="careers-name"
              className="block text-xs font-semibold uppercase tracking-wide text-primary"
            >
              Full Name *
            </label>
            <input
              id="careers-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((p) => ({ ...p, name: undefined }));
              }}
              placeholder="Your full name"
              className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-700">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="careers-email"
              className="block text-xs font-semibold uppercase tracking-wide text-primary"
            >
              Email Address *
            </label>
            <input
              id="careers-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: undefined }));
              }}
              placeholder="you@example.com"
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
              htmlFor="careers-phone"
              className="block text-xs font-semibold uppercase tracking-wide text-primary"
            >
              Phone Number *
            </label>
            <input
              id="careers-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors((p) => ({ ...p, phone: undefined }));
              }}
              placeholder="+91 98765 43210"
              className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="careers-exp"
              className="block text-xs font-semibold uppercase tracking-wide text-primary"
            >
              Years of Experience *
            </label>
            <input
              id="careers-exp"
              name="experienceYears"
              type="text"
              required
              value={experienceYears}
              onChange={(e) => {
                setExperienceYears(e.target.value);
                setErrors((p) => ({ ...p, experienceYears: undefined }));
              }}
              placeholder="e.g. 2.5 years or Graduate"
              className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            {errors.experienceYears && (
              <p className="mt-1 text-xs text-red-700">{errors.experienceYears}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="careers-role-input"
              className="block text-xs font-semibold uppercase tracking-wide text-primary"
            >
              Target Role *
            </label>
            <input
              id="careers-role-input"
              name="roleTitle"
              type="text"
              required
              value={roleTitle}
              onChange={(e) => {
                setRoleId(careersContent.generalRole.id);
                setRoleTitle(e.target.value);
                setErrors((p) => ({ ...p, roleTitle: undefined }));
              }}
              className="mt-1.5 w-full rounded-control border border-surface-border bg-surface-muted px-3.5 py-2.5 text-sm font-medium text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            {errors.roleTitle && (
              <p className="mt-1 text-xs text-red-700">{errors.roleTitle}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="careers-portfolio"
              className="block text-xs font-semibold uppercase tracking-wide text-primary"
            >
              GitHub / LinkedIn / Portfolio (Optional)
            </label>
            <input
              id="careers-portfolio"
              name="portfolioUrl"
              type="url"
              value={portfolioUrl}
              onChange={(e) => {
                setPortfolioUrl(e.target.value);
                setErrors((p) => ({ ...p, portfolioUrl: undefined }));
              }}
              placeholder="https://github.com/username"
              className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            {errors.portfolioUrl && (
              <p className="mt-1 text-xs text-red-700">{errors.portfolioUrl}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="careers-resume"
            className="block text-xs font-semibold uppercase tracking-wide text-primary"
          >
            Resume (PDF, max 5 MB) *
          </label>
          <div className="mt-1.5 flex flex-wrap items-center gap-3 rounded-control border border-dashed border-surface-border bg-surface-muted/60 p-4">
            <input
              ref={fileInputRef}
              id="careers-resume"
              name="resume"
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFileChange}
              className="block w-full text-xs text-ink file:mr-4 file:rounded-control file:border-0 file:bg-primary file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-primary/90 sm:w-auto"
            />
            {resumeFile && (
              <span className="text-xs font-medium text-emerald-800">
                Selected: {resumeFile.name} (
                {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB)
              </span>
            )}
          </div>
          {errors.resume && (
            <p className="mt-1 text-xs text-red-700">{errors.resume}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="careers-note"
            className="block text-xs font-semibold uppercase tracking-wide text-primary"
          >
            Brief Note About Your Work *
          </label>
          <textarea
            id="careers-note"
            name="coverNote"
            rows={4}
            required
            value={coverNote}
            onChange={(e) => {
              setCoverNote(e.target.value);
              setErrors((p) => ({ ...p, coverNote: undefined }));
            }}
            placeholder="Tell us about projects you've built or technologies you work deepest with..."
            className="mt-1.5 w-full rounded-control border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          {errors.coverNote && (
            <p className="mt-1 text-xs text-red-700">{errors.coverNote}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Uploading Application..." : "Submit Application"}
        </button>
      </form>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
