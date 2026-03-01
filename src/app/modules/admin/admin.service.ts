import { prisma } from "../../lib/prisma";
import status from "http-status";
import { IAdminUpdate } from "./admin.interface";

const getAdmins = async () => {
  return await prisma.admin.findMany({
    where: { isDeleted: false },
    include: {
      user: true,
    },
  });
};

const getSingleAdmin = async (id: string) => {
  return await prisma.admin.findUnique({
    where: { id },
    include: {
      user: true,
    },
  });
};

const updateAdmin = async (id: string, payload: IAdminUpdate) => {
  console.log("Admin update payload:", { id, ...payload }); // Debug log

  return await prisma.admin.update({
    where: { id },
    data: {
      ...payload,
    },
    include: {
      user: true,
    },
  });
};

const deleteAdmin = async (id: string) => {
  return await prisma.admin.update({
    where: { id },
    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
};

export const adminService = {
  getAdmins,
  getSingleAdmin,
  updateAdmin,
  deleteAdmin,
};
