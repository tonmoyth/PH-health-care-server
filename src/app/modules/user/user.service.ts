import status from "http-status";
import AppError from "../../../errorHelers/AppError";
import { Role, Speciality } from "../../../generated/prisma/client";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import {
  ICreateAdmin,
  ICreateDoctorPayload,
  ICreateSuperAdmin,
} from "./interface";
import { th } from "zod/locales";

const createDoctor = async (payload: ICreateDoctorPayload) => {
  const specialities: Speciality[] = [];

  for (const specialitiesId of payload.specialities) {
    const speciality = await prisma.speciality.findUnique({
      where: {
        id: specialitiesId,
      },
    });

    if (!speciality) {
      // throw new Error(`Speciality with id ${specialitiesId} not found`);
      throw new AppError(
        400,
        `Speciality with id ${specialitiesId} not found`,
        "",
      );
    }
    specialities.push(speciality);
  }

  const isExist = await prisma.user.findUnique({
    where: {
      email: payload.doctor.email,
    },
  });

  if (isExist) {
    throw new AppError(
      status.BAD_REQUEST,
      `User with email ${payload.doctor.email} already exists`,
      "",
    );
  }

  const userData = await auth.api.signUpEmail({
    body: {
      name: payload.doctor.name,
      email: payload.doctor.email,
      password: payload.password,
      role: Role.DOCTOR,
      needPasswordChange: true,
    },
  });

  try {
    const result = await prisma.$transaction(async (tx) => {
      const doctorData = await tx.doctor.create({
        data: {
          userId: userData.user.id,
          ...payload.doctor,
        },
      });

      const doctorSpecialityData = specialities.map((speliaty) => {
        return {
          doctorId: doctorData.id,
          specialityId: speliaty.id,
        };
      });

      await tx.doctorSpeciality.createMany({
        data: doctorSpecialityData,
      });

      const doctor = await tx.doctor.findUnique({
        where: {
          id: doctorData.id,
        },
        select: {
          id: true,
          name: true,
          email: true,
          profilePhoto: true,
          contactNumber: true,
          address: true,
          registrationNumber: true,
          experienceYears: true,
          appointmentFee: true,
          qualifications: true,
          currentWorkingPlace: true,
          designation: true,
          createdAt: true,
          updatedAt: true,
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
              createdAt: true,
              updatedAt: true,
            },
          },
          doctorSpecialities: {
            select: {
              speciality: {
                select: {
                  id: true,
                  title: true,
                },
              },
            },
          },
        },
      });
      return doctor;
    });

    return result;
  } catch (error) {
    console.error("Error creating doctor:", error);
    await prisma.user.delete({
      where: {
        id: userData.user.id,
      },
    });
  }
};

const createAdmin = async (payload: ICreateAdmin) => {
  // Check if user with the same email already exists
  const isExist = await prisma.user.findUnique({
    where: {
      email: payload.admin.email,
    },
  });

  if (isExist) {
    throw new AppError(
      status.BAD_REQUEST,
      `User with email ${payload.admin.email} already exists`,
      "",
    );
  }

  //singup the user
  const userData = await auth.api.signUpEmail({
    body: {
      name: payload.admin.name,
      email: payload.admin.email,
      password: payload.password,
      role: Role.ADMIN,
      needPasswordChange: true,
    },
  });

  try {
    const result = await prisma.$transaction(async (tx) => {
      const adminData = await tx.admin.create({
        data: {
          userId: userData.user.id,
          ...payload.admin,
        },
      });

      // create admin data
      const createAdminData = await tx.admin.findUnique({
        where: {
          id: adminData.id,
        },
        include: {
          user: true,
        },
      });
      return createAdminData;
    });
    return result;
  } catch (error) {
    await prisma.user.delete({
      where: {
        id: userData.user.id,
      },
    });
    throw new AppError(
      status.INTERNAL_SERVER_ERROR,
      "Failed to create admin",
      "",
    );
  }
};

const createSuperAdmin = async (payload: ICreateSuperAdmin) => {
  // Step 1: check if user exists by email
  const isExist = await prisma.user.findUnique({
    where: { email: payload.superAdmin.email },
  });

  if (isExist) {
    throw new AppError(
      status.BAD_REQUEST,
      `User with email ${payload.superAdmin.email} already exists`,
      "",
    );
  }

  // Step 2: sign up user with better-auth
  const userData = await auth.api.signUpEmail({
    body: {
      name: payload.superAdmin.name,
      email: payload.superAdmin.email,
      password: payload.password,
      role: Role.SUPER_ADMIN,
      needPasswordChange: true,
    },
  });

  if (!userData.user) {
    throw new AppError(
      status.INTERNAL_SERVER_ERROR,
      "User creation failed",
      "",
    );
  }

  // Step 3: create super admin using transaction and try/catch
  try {
    const result = await prisma.$transaction(async (tx) => {
      const superAdminData = await tx.superAdmin.create({
        data: {
          userId: userData.user.id,
          ...payload.superAdmin,
        },
        include: {
          user: true,
        },
      });

      return superAdminData;
    });

    return result;
  } catch (error) {
    // Step 4: delete created user if anything fails
    try {
      await prisma.user.delete({ where: { id: userData.user.id } });
      throw new AppError(
        status.INTERNAL_SERVER_ERROR,
        "Failed to create super admin, user deleted",
        "",
      );
    } catch (deleteErr) {
      console.error(
        "Failed to delete user after super admin creation error:",
        deleteErr,
      );
    }

    throw new AppError(
      status.INTERNAL_SERVER_ERROR,
      "Failed to create super admin",
      "",
    );
  }
};

export const userService = {
  createDoctor,
  createAdmin,
  createSuperAdmin,
};
