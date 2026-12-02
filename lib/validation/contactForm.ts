import { z } from "zod";
import { contactContent } from "@/content/home/contact";

const { validation } = contactContent.form;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, validation.nameRequired)
    .min(2, validation.nameTooShort)
    .max(100),
  email: z.string().trim().email(validation.emailInvalid).max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s().-]{6,19}$/, validation.phoneInvalid)
    .refine((val) => val.replace(/\D/g, "").length >= 7, {
      message: validation.phoneInvalid,
    }),
  service: z.string().trim().min(1, validation.serviceRequired).max(120),
  message: z
    .string()
    .trim()
    .min(1, validation.messageRequired)
    .min(10, validation.messageTooShort)
    .max(2000),
  // Honeypot field — must stay empty for human visitors
  companyWebsite: z.string().optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export type ContactFormErrors = Partial<
  Record<Exclude<keyof ContactFormInput, "companyWebsite">, string>
>;
