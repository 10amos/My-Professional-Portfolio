import { z } from "zod";

export const inquiryTypes = [
  "Hiring / Full-Time Role",
  "Software Development Project",
  "Enterprise IT Consulting",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  inquiry: z.enum(inquiryTypes),
  message: z.string().trim().min(20, "Please include at least 20 characters.").max(5000, "Please keep your message under 5,000 characters."),
  website: z.string().max(0),
});

export type ContactState = { status: "idle" | "success" | "error"; message: string };
