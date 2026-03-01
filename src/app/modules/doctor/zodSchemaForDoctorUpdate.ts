import z from "zod";

export const zodSchemaForDoctorUpdate = z
  .object({
    name: z
      .string()
      .min(5, "Name must be at least 5 characters long")
      .max(30, "Name must be at most 30 characters long"),
    profilePhoto: z.string().url("Invalid URL format"),
    contactNumber: z
      .string()
      .min(10, "Contact number must be at least 10 characters long")
      .max(15, "Contact number must be at most 15 characters long"),
    address: z
      .string()
      .min(10, "Address must be at least 10 characters long")
      .max(100, "Address must be at most 100 characters long"),
    experienceYears: z
      .number()
      .int("Experience years must be a number")
      .nonnegative("Experience years cannot be negative"),
    appointmentFee: z
      .number()
      .int("Appointment fee is required and must be a number")
      .nonnegative("Appointment fee cannot be negative"),
    applicationFee: z
      .number()
      .int("Application fee is required and must be a number")
      .nonnegative("Application fee cannot be negative"),
    currentWorkingPlace: z
      .string()
      .min(5, "Current working place must be at least 5 characters long")
      .max(100, "Current working place must be at most 100 characters long"),
    designation: z
      .string()
      .min(5, "Designation must be at least 5 characters long")
      .max(100, "Designation must be at most 100 characters long"),
  })
  .partial();
