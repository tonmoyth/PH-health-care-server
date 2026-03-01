import { NextFunction, Request, Response } from "express";
import { envVers } from "../../config/env";
import status from "http-status";
import z from "zod";
import { IErrorSecure, IResponseError } from "../../interface/error.interface";
import { zodErrorHandler } from "../../errorHelers/error.handlers";
import AppError from "../../errorHelers/AppError";
import { deleteFileFromCloudinary } from "../../config/cloudinary";

export const globalErrorHandler = async (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // if (envVers.NODE_ENV === "development") {
  //   console.log("error from global error handler", error);
  // }

  let errorSecure: IErrorSecure[] = [];
  let statusCode: number = status.INTERNAL_SERVER_ERROR;
  let message: string = "Internal Server Error";
  let stack: string | undefined = undefined;

  if (req.file) {
    await deleteFileFromCloudinary(req.file.path);
  }

  if (req.files && Array.isArray(req.files) && req.files.length > 0) {
    const imgageFiles = req.files.map((file) => file.path);

    await Promise.all(
      imgageFiles.map((filePath) => deleteFileFromCloudinary(filePath)),
    );
  }

  if (error instanceof z.ZodError) {
    const simplefiedError = zodErrorHandler(error);
    statusCode = simplefiedError.statusCode as number;
    message = simplefiedError.message;
    errorSecure = [...simplefiedError.errorSecure];
    stack = error.stack;
  } else if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
    stack = error.stack;
  } else if (error instanceof Error) {
    statusCode = status.INTERNAL_SERVER_ERROR;
    message = error.message;
    stack = error.stack;
  }

  const responseError: IResponseError = {
    seccess: false,
    statusCode,
    stack,
    message,
    errorSecure,
    error: envVers.NODE_ENV === "development" ? error.message : undefined,
  };
  res.status(statusCode).json(responseError);
};
