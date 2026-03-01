import z from "zod";

export const specialityZodSchema = z.object({
  title: z.string("Title is required").min(1, "Title is required"),
});
