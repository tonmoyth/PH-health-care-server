import status from "http-status";
import { IErrorSecure, IResponseError } from "../interface/error.interface";
import z from "zod";

export const zodErrorHandler = (err: z.ZodError): IResponseError => {
  const statusCode = status.BAD_REQUEST;
  const message = "Validation Error";
  const errorSecure: IErrorSecure[] = [];

  err.issues.forEach((err) => {
    errorSecure.push({
      path: err.path.join(".") || "unknown",
      message: err.message,
    });
  });

  return {
    seccess: false,
    message,
    errorSecure,
    statusCode,
  };
};
