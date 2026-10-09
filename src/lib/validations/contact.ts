import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  lastName: z.string().trim().min(2, "Last name is required"),
  email: z.string().trim().email("Invalid email address"),
  phone: z.string().trim().regex(/^(?:\+977[- ]?)?(?:98|97)[0-9]{8}$|^0[1-9][0-9]{6,7}$/, "Invalid Nepali phone number").optional().or(z.literal("")),
  topic: z.string().trim().min(1, "Topic is required"),
  subject: z.string().trim().min(2, "Subject is required"),
  message: z.string().trim().min(10, "Message must be at least 10 characters long"),
  consent: z.boolean().refine((value) => value, "You must consent to the privacy policy"),
});
