import { z } from "zod";

export const updateSuperAdminSchema = z.object({
  name: z
    .string()
    .optional()
    .refine((val) => val === undefined || val.length > 0, {
      message: "Name must be a non-empty string.",
    }),
  email: z.string().email("Invalid email address").optional(),
  profilePhoto: z.string().url("Invalid profile photo URL").optional(),
  contactNumber: z
    .string()
    .optional()
    .refine((val) => val === undefined || val.length > 0, {
      message: "Contact number must be a non-empty string.",
    }),
});
