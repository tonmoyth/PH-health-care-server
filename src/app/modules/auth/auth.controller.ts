import { Request, Response } from "express";
import { catchAsyc } from "../../../shared/catch";
import { authServices } from "./auth.service";
import { sendResponse } from "../../../shared/sendResponse";

const userRegister = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await authServices.userRegister(payload);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: 201,
    message: "User Register Succesfully",
    data: result,
  });
});

const userLogin = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await authServices.userLogin(payload);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: 200,
    message: "User Login Succesfully",
    data: result,
  });
});

export const authController = {
  userRegister,
  userLogin,
};
