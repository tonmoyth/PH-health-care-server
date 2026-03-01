import * as z from "zod";
import { Gender } from "../../../generated/prisma";

export const zodSchemaForCreateDoctor = z.object({
  password: z
    .string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(20, "Password must be at most 20 characters long"),
  doctor: z.object({
    name: z
      .string("Name is required")
      .min(5, "Name must be at least 5 characters long")
      .max(30, "Name must be at most 20 characters long"),

    email: z.email("Invalid email address").nonempty("Email is required"),
    profilePhoto: z
      .string("Profile photo URL is required")
      .url("Invalid URL format"),
    contactNumber: z
      .string("Contact number is required")
      .min(10, "Contact number must be at least 10 characters long")
      .max(15, "Contact number must be at most 15 characters long"),
    address: z
      .string("Address is required")
      .min(10, "Address must be at least 10 characters long")
      .max(100, "Address must be at most 100 characters long"),
    registrationNumber: z
      .string("Registration number is required")
      .min(5, "Registration number must be at least 5 characters long")
      .max(20, "Registration number must be at most 20 characters long")
      .optional(),
    experienceYears: z
      .int("Experience years must be a number")
      .nonnegative("Experience years cannot be negative")
      .optional(),
    gender: z.enum(
      [Gender.MALE, Gender.FEMALE],
      "Gender must be either 'MALE' or 'FEMALE'",
    ),
    appointmentFee: z
      .int("Appointment fee is required and must be a number")
      .nonnegative("Appointment fee cannot be negative"),
    qualifications: z
      .string("Qualifications is required")
      .min(5, "Qualifications must be at least 5 characters long"),
    currentWorkingPlace: z
      .string("Current working place is required")
      .min(5, "Current working place must be at least 5 characters long")
      .optional(),
    designation: z
      .string("Designation is required")
      .min(5, "Designation must be at least 5 characters long")
      .optional(),
  }),
  specialities: z.array(z.uuid()).min(1, "At least one speciality is required"),
});

export const zodSchemaForCreateAdmin = z.object({
  password: z
    .string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(20, "Password must be at most 20 characters long"),
  admin: z.object({
    name: z
      .string("Name is required")
      .min(3, "Name must be at least 3 characters long")
      .max(50, "Name must be at most 50 characters long"),
    email: z.email("Invalid email address").nonempty("Email is required"),
    profilePhoto: z
      .string("Profile photo URL is required")
      .url("Invalid URL format")
      .optional(),
    contactNumber: z
      .string("Contact number is required")
      .min(10, "Contact number must be at least 10 characters long")
      .max(15, "Contact number must be at most 15 characters long"),
  }),
});

export const zodSchemaForCreateSuperAdmin = z.object({
  password: z
    .string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(20, "Password must be at most 20 characters long"),
  superAdmin: z.object({
    name: z
      .string("Name is required")
      .min(3, "Name must be at least 3 characters long")
      .max(50, "Name must be at most 50 characters long"),
    email: z.email("Invalid email address").nonempty("Email is required"),
    profilePhoto: z
      .string("Profile photo URL is required")
      .url("Invalid URL format")
      .optional(),
    contactNumber: z
      .string("Contact number is required")
      .min(10, "Contact number must be at least 10 characters long")
      .max(15, "Contact number must be at most 15 characters long"),
  }),
});
