import { z } from "zod";

export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

export const jobApplicationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s().-]{6,19}$/, "Please enter a valid phone number.")
    .refine((val) => val.replace(/\D/g, "").length >= 7, {
      message: "Please enter a valid phone number.",
    }),
  roleId: z.string().trim().min(1).max(80),
  roleTitle: z.string().trim().min(2).max(160),
  experienceYears: z
    .string()
    .trim()
    .min(1, "Please specify your years of relevant experience.")
    .max(40),
  portfolioUrl: z
    .string()
    .trim()
    .max(240)
    .refine(
      (val) => val === "" || /^https?:\/\/.+/i.test(val),
      "Portfolio or LinkedIn URL must start with http:// or https://"
    ),
  coverNote: z
    .string()
    .trim()
    .min(10, "Please share a brief note about your recent work.")
    .max(2000),
  companyWebsite: z.string().optional().default(""),
});

export type JobApplicationInput = z.infer<typeof jobApplicationSchema>;

export type JobApplicationErrors = Partial<
  Record<Exclude<keyof JobApplicationInput, "companyWebsite">, string> & {
    resume?: string;
  }
>;

export function validateResumeFileClient(file: File | null): string | null {
  if (!file) {
    return "Please attach your resume as a PDF (up to 5 MB).";
  }
  const lowerName = file.name.toLowerCase();
  const isPdfType = file.type === "application/pdf" || lowerName.endsWith(".pdf");
  if (!isPdfType) {
    return "Only PDF files (.pdf) are accepted for resume uploads.";
  }
  if (file.size === 0) {
    return "The selected PDF file appears to be empty.";
  }
  if (file.size > MAX_RESUME_BYTES) {
    return "Resume file size must be 5 MB or smaller.";
  }
  return null;
}
