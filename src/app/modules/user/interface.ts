/*
model Doctor {
    id                  String    @id @default(uuid())
    name                String
    email               String    @unique
    profilePhoto        String?
    contactNumber       String?
    address             String?
    isDeleted           Boolean   @default(false)
    deletedAt           DateTime?
    registrationNumber  String    @unique
    experienceYears     Int       @default(0)
    gender              Gender
    appointmentFee      Float     @default(0)
    qualifications      String
    currentWorkingPlace String
    designation         String
    avrageRating        Float     @default(0.0)

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt

    userId String @unique
    user   User   @relation(fields: [userId], references: [id], onDelete: Cascade, onUpdate: Cascade)

    doctorSpecialities DoctorSpeciality[]

    @@index([email], name: "idx_doctor_email")
    @@index([isDeleted], name: "idx_doctor_isDeleted")
    @@map("doctor")
}

*/

import { Gender } from "../../../generated/prisma/enums";

export interface ICreateDoctorPayload {
  password: string;
  doctor: {
    name: string;
    email: string;
    profilePhoto?: string;
    contactNumber?: string;
    address?: string;
    registrationNumber: string;
    experienceYears?: number;
    gender: Gender;
    appointmentFee: number;
    qualifications: string;
    currentWorkingPlace: string;
    designation: string;
  };
  specialities: string[];
}

export interface ICreateAdmin {
  password: string;
  admin: {
    name: string;
    email: string;
    profilePhoto?: string;
    contactNumber: string;
  };
}

export interface ICreateSuperAdmin {
  password: string;
  superAdmin: {
    name: string;
    email: string;
    profilePhoto?: string;
    contactNumber: string;
  };
}
