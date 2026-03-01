import { Doctor, Prisma } from "../../../generated/prisma";
import { IQueryParams } from "../../../interface/queryBuilder.interface";
import { QueryBuilder } from "../../../utils/queryBuilder";
import { prisma } from "../../lib/prisma";
import {
  doctorFilterableFields,
  doctorIncludeConfig,
  doctorSearchableFields,
} from "./doctor.constant";

const getDoctors = async (query: IQueryParams) => {
  const queryBuilder = new QueryBuilder<
    Doctor,
    Prisma.DoctorWhereInput,
    Prisma.DoctorInclude
  >(prisma.doctor, query, {
    searchableFields: doctorSearchableFields,
    filterableFields: doctorFilterableFields,
  });

  const result = await queryBuilder
    .search()
    .filter()
    .where({
      isDeleted: false,
    })
    .include({
      user: true,
      // specialties: true,
      doctorSpecialities: {
        include: {
          speciality: true,
        },
      },
    })
    .dynamicInclude(doctorIncludeConfig)
    .paginate()
    .sort()
    .fields()
    .execute();

  console.log(result);
  return result;
};

const getSingleDoctor = async (id: string) => {
  return await prisma.doctor.findUnique({
    where: {
      id,
    },
    include: {
      doctorSpecialities: {
        include: {
          speciality: true,
        },
      },
    },
  });
};

const updateDoctor = async (id: string, payload: any) => {
  return await prisma.doctor.update({
    where: {
      id,
    },
    data: payload,
  });
};

const deleteDoctor = async (id: string) => {
  return await prisma.doctor.delete({ where: { id } });
};

export const doctorService = {
  getDoctors,
  updateDoctor,
  getSingleDoctor,
  deleteDoctor,
};
