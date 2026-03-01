import { Request, Response } from "express";
import { adminService } from "./admin.service";
import status from "http-status";
import { catchAsyc } from "../../../shared/catch";

const getAdmins = catchAsyc(async (req: Request, res: Response) => {
  const result = await adminService.getAdmins();

  res.status(status.OK).json({
    success: true,
    message: "Admins fetched successfully",
    data: result,
  });
});

const getSingleAdmin = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await adminService.getSingleAdmin(id as string);

  res.status(status.OK).json({
    success: true,
    message: "Admin fetched successfully",
    data: result,
  });
});

const updateAdmin = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;

  const result = await adminService.updateAdmin(id as string, payload);

  res.status(status.OK).json({
    success: true,
    message: "Admin updated successfully",
    data: result,
  });
});

const deleteAdmin = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await adminService.deleteAdmin(id as string);

  res.status(status.OK).json({
    success: true,
    message: "Admin deleted successfully",
    data: result,
  });
});

export const adminController = {
  getAdmins,
  getSingleAdmin,
  updateAdmin,
  deleteAdmin,
};
