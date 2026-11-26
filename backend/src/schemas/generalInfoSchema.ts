import { z } from "zod";

export const generalInfoSchema = z.object({
  schoolName: z.string().trim().min(1, "School name is required"),

  affiliationNumber: z
    .string()
    .trim()
    .min(1, "Affiliation number is required"),

  schoolCode: z
    .string()
    .trim()
    .min(1, "School code is required"),

  address: z.string().trim().min(1, "Address is required"),

  principalName: z
    .string()
    .trim()
    .min(1, "Principal name is required"),

  principalQualification: z
    .string()
    .trim()
    .min(1, "Principal qualification is required"),

  email: z.string().trim().email("Invalid email address"),

  landline: z.string().trim().optional().default(""),

  mobile: z.string().trim().min(1, "Mobile number is required"),
});

export type GeneralInfoInput = z.infer<typeof generalInfoSchema>;