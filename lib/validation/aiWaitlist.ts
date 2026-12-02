import { z } from "zod";

export const aiWaitlistSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid work email.").max(160),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or team name.")
    .max(120),
  role: z.string().trim().min(2, "Please share your role or title.").max(100),
  useCase: z
    .string()
    .trim()
    .min(10, "Please describe the workflow you want to evaluate.")
    .max(1500),
  companyWebsite: z.string().optional().default(""),
});

export type AiWaitlistInput = z.infer<typeof aiWaitlistSchema>;

export type AiWaitlistErrors = Partial<
  Record<Exclude<keyof AiWaitlistInput, "companyWebsite">, string>
>;
