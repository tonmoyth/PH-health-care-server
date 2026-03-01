import * as z from "zod";

export const zodSchemaForUpdateAdmin = z.object({
  name: z
    .string("Name is required")
    .min(3, "Name must be at least 3 characters long")
    .max(50, "Name must be at most 50 characters long")
    .optional(),
  email: z.email("Invalid email address").optional(),
  profilePhoto: z
    .string("Profile photo URL is required")
    .url("Invalid URL format")
    .optional(),
  contactNumber: z
    .string("Contact number is required")
    .min(10, "Contact number must be at least 10 characters long")
    .max(15, "Contact number must be at most 15 characters long")
    .optional(),
});
