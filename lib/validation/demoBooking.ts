import { z } from "zod";
import { demoModalContent } from "@/content/demoModal";

const { validation } = demoModalContent;

export const demoBookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, validation.nameRequired)
    .min(2, validation.nameTooShort)
    .max(100, validation.nameTooLong),
  email: z
    .string()
    .trim()
    .min(1, validation.emailRequired)
    .email(validation.emailInvalid)
    .max(160, validation.emailInvalid),
  phone: z
    .string()
    .trim()
    .min(1, validation.phoneRequired)
    .regex(/^[+\d][\d\s().-]{6,19}$/, validation.phoneInvalid)
    .refine((val) => val.replace(/\D/g, "").length >= 7, {
      message: validation.phoneInvalid,
    }),
  preferredDateTime: z
    .string()
    .trim()
    .min(1, validation.dateTimeRequired)
    .refine((val) => !Number.isNaN(Date.parse(val)), {
      message: validation.dateTimeInvalid,
    })
    .refine((val) => Date.parse(val) > Date.now() - 60_000, {
      message: validation.dateTimePast,
    }),
  message: z
    .string()
    .trim()
    .min(1, validation.messageRequired)
    .min(10, validation.messageTooShort)
    .max(1000, validation.messageTooLong),
});

export type DemoBookingInput = z.infer<typeof demoBookingSchema>;

export type DemoBookingErrors = Partial<Record<keyof DemoBookingInput, string>>;
