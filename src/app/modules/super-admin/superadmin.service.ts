import { SuperAdmin } from "./superadmin.interface";
import { prisma } from "../../lib/prisma";

const getAllSuperAdmin = async () => {
  return await prisma.superAdmin.findMany({
    where: { isDeleted: false },
    include: { user: true },
  });
};

const getSingleSuperAdmin = async (id: string) => {
  return await prisma.superAdmin.findUnique({
    where: { id },
    include: { user: true },
  });
};

const updateSuperAdmin = async (id: string, data: Partial<SuperAdmin>) => {
  return await prisma.superAdmin.update({
    where: { id },
    data,
    include: { user: true },
  });
};

const deleteSuperAdmin = async (id: string): Promise<{ success: boolean }> => {
  await prisma.superAdmin.update({
    where: { id },
    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
  return { success: true };
};

export const SuperAdminService = {
  getAllSuperAdmin,
  getSingleSuperAdmin,
  updateSuperAdmin,
  deleteSuperAdmin,
};
