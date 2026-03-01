import { Request, Response } from "express";

import status from "http-status";
import { catchAsyc } from "../../../shared/catch";
import { sendResponse } from "../../../shared/sendResponse";
import { SuperAdminService } from "./superadmin.service";

const getAllSuperAdmin = catchAsyc(async (req: Request, res: Response) => {
  const result = await SuperAdminService.getAllSuperAdmin();
  sendResponse(res, {
    httpStatusCode: status.OK,
    seccess: true,
    message: "SuperAdmin fetched successfully",
    data: result,
  });
});

const getSingleSuperAdmin = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await SuperAdminService.getSingleSuperAdmin(id as string);
  sendResponse(res, {
    httpStatusCode: status.OK,
    seccess: true,
    message: "SuperAdmin fetched successfully",
    data: result,
  });
});

const updateSuperAdmin = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;
  const result = await SuperAdminService.updateSuperAdmin(
    id as string,
    payload,
  );
  sendResponse(res, {
    httpStatusCode: status.OK,
    seccess: true,
    message: "SuperAdmin updated successfully",
    data: result,
  });
});

const deleteSuperAdmin = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await SuperAdminService.deleteSuperAdmin(id as string);
  sendResponse(res, {
    httpStatusCode: status.OK,
    seccess: true,
    message: "SuperAdmin deleted successfully",
    data: result,
  });
});

export const superAdminController = {
  getAllSuperAdmin,
  getSingleSuperAdmin,
  updateSuperAdmin,
  deleteSuperAdmin,
};
