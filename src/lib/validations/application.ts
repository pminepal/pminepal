import { z } from "zod";

export const applicationSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  contact: z.string().trim().regex(/^(?:\+977[- ]?)?(?:98|97)[0-9]{8}$|^0[1-9][0-9]{6,7}$/, "Please enter a valid Nepali mobile or landline number"),
  email: z.string().trim().email("Please enter a valid email address"),
  roleType: z.enum(["MENTOR", "MENTEE", "VOLUNTEER"], {
    message: "Please select whether you wish to be a Mentor, Mentee, or Volunteer",
  }),
  expertise: z.string().trim().min(2, "Please specify your areas of expertise or interest"),
  yearsOfExperience: z.string().trim().min(1, "Please indicate your years of experience"),
  hasPMIId: z.boolean().default(false),
  PMIId: z.string().trim().optional(),
}).refine(
  (data) => {
    if (data.hasPMIId && (!data.PMIId || data.PMIId.trim().length < 2)) {
      return false;
    }
    return true;
  },
  {
    message: "Please enter your PMI® ID number",
    path: ["PMIId"],
  }
);

export type ApplicationInput = z.infer<typeof applicationSchema>;
