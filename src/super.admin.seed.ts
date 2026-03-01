import { th } from "zod/locales";
import { auth } from "./app/lib/auth";
import { prisma } from "./app/lib/prisma";
import AppError from "./errorHelers/AppError";
import status from "http-status";
import { Role } from "./generated/prisma";

const createSuperAdmin = async () => {
  try {
    // Check if super admin already exists
    const existingSuperAdmin = await prisma.user.findFirst({
      where: {
        email: "superadmin@gmail.com",
      },
    });

    if (existingSuperAdmin) {
      throw new AppError(status.CONFLICT, "Super admin already exists");
    }

    // Create user with better-auth
    const userData = await auth.api.signUpEmail({
      body: {
        name: "Nurislam hasan Tonmoy",
        email: "tonmoycoc19@gmail.com",
        password: "123456",
        role: Role.SUPER_ADMIN,
      },
    });

    if (!userData.user) {
      throw new AppError(status.INTERNAL_SERVER_ERROR, "User creation failed");
    }

    // Create super admin record using transaction
    try {
      const superAdmin = await prisma.$transaction(async (tx) => {
        // Create super admin record
        const superAdminRecord = await tx.superAdmin.create({
          data: {
            userId: userData.user.id,
            name: userData.user.name,
            email: userData.user.email,
            profilePhoto: "https://example.com/super-admin.jpg",
            contactNumber: "+8801700000000",
          },
        });
        const superAdminData = await tx.superAdmin.findUnique({
          where: { id: superAdminRecord.id },
          include: {
            user: true,
          },
        });
        return superAdminData;
      });

      console.log("Super admin created successfully:", superAdmin);
      return superAdmin;
    } catch (error: any) {
      // Delete user if super admin creation fails
      console.error("Super admin creation failed, deleting user...");
      await prisma.user.delete({
        where: { id: userData.user.id },
      });
      throw new AppError(
        status.INTERNAL_SERVER_ERROR,
        error.message || "Super admin creation failed",
      );
    }
  } finally {
    await prisma.$disconnect();
  }
};

// Run the seed function
createSuperAdmin();
