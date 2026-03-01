import { Request, Response } from "express";

import { doctorService } from "./doctor.service";
import status from "http-status";
import { catchAsyc } from "../../../shared/catch";
import { IQueryParams } from "../../../interface/queryBuilder.interface";

const getDoctor = catchAsyc(async (req: Request, res: Response) => {
  const query = req.query;
  const result = await doctorService.getDoctors(query as IQueryParams);

  res.status(status.OK).json({
    success: true,
    message: "Doctor fetched successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getSingleDoctor = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await doctorService.getSingleDoctor(id as string);
  res.status(status.OK).json({
    success: true,
    message: "Doctor fetched successfully",
    data: result,
  });
});

const updateDoctor = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;

  const result = await doctorService.updateDoctor(id as string, payload);

  res.status(status.OK).json({
    success: true,
    message: "Doctor updated successfully",
    data: result,
  });
});

const deleteDoctor = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await doctorService.deleteDoctor(id as string);

  res.status(status.OK).json({
    success: true,
    message: "Doctor deleted successfully",
    data: result,
  });
});

export const doctorController = {
  getDoctor,
  updateDoctor,
  getSingleDoctor,
  deleteDoctor,
};
