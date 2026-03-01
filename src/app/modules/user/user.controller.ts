import { Request, Response } from "express";
import { catchAsyc } from "../../../shared/catch";
import { userService } from "./user.service";
import status from "http-status";

const createSuperAdmin = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await userService.createSuperAdmin(payload);

  res.status(status.CREATED).json({
    success: true,
    message: "Super Admin created successfully",
    data: result,
  });
});

const createDoctor = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;

  const result = await userService.createDoctor(payload);

  res.status(status.CREATED).json({
    success: true,
    message: "Doctor created successfully",
    data: result,
  });
});

const createAdmin = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;

  const result = await userService.createAdmin(payload);

  res.status(status.CREATED).json({
    success: true,
    message: "Admin created successfully",
    data: result,
  });
});

export const userController = {
  createDoctor,
  createAdmin,
  createSuperAdmin,
};
