import { z } from "zod";

export const documentsInformationSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Document title is required")
    .max(255, "Document title cannot exceed 255 characters"),
});

export type DocumentsInformationInput = z.infer<
  typeof documentsInformationSchema
>;