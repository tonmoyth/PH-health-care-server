import { NextFunction, Request, RequestHandler, Response } from "express";
import { specialityServices } from "./specilaties.service";
import { catchAsyc } from "../../../shared/catch";
import { sendResponse } from "../../../shared/sendResponse";

const getSpecialites = catchAsyc(async (req: Request, res: Response) => {
  const result = await specialityServices.getSpecialites();

  sendResponse(res, {
    httpStatusCode: 200,
    seccess: true,
    message: "specialites fetch succesfully",
    data: result,
  });
});

const createSpecialites = catchAsyc(async (req: Request, res: Response) => {
  const payload = {
    ...req.body,
    icon: req.file?.path,
  };
  const result = await specialityServices.createSpecialites(payload);
  sendResponse(res, {
    httpStatusCode: 201,
    seccess: true,
    message: "Specialites created Successfully",
    data: result,
  });
});

const updateSpecialites = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;
  const { id } = req.params;
  const result = await specialityServices.updatedSpecialites(
    id as string,
    payload,
  );

  sendResponse(res, {
    httpStatusCode: 200,
    seccess: true,
    message: "Specialites updated Successfully",
    data: result,
  });
});

const deleteSpecialites = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await specialityServices.deleteSpecialites(id as string);

  sendResponse(res, {
    httpStatusCode: 200,
    seccess: true,
    message: "Specialites deleted Successfully",
    data: result,
  });
});

export const specialityControllers = {
  createSpecialites,
  getSpecialites,
  updateSpecialites,
  deleteSpecialites,
};
