import { Speciality } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const getSpecialites = async () => {
  return await prisma.speciality.findMany();
};

const createSpecialites = async (payload: Speciality) => {
  return await prisma.speciality.create({
    data: payload,
  });
};

const updatedSpecialites = async (id: string, data: Speciality) => {
  return await prisma.speciality.update({
    where: {
      id,
    },
    data,
  });
};

const deleteSpecialites = async (id: string) => {
  return await prisma.speciality.delete({
    where: {
      id,
    },
  });
};

export const specialityServices = {
  createSpecialites,
  getSpecialites,
  updatedSpecialites,
  deleteSpecialites,
};
