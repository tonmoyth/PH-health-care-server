import { NextFunction, Request, Response } from "express";
import z from "zod";

export const zodValidation = (zodSchema: z.ZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.body.data) {
      req.body = JSON.parse(req.body.data);
    }
    const doctorData = req.body;

    const result = zodSchema.safeParse(doctorData);
    if (!result.success) {
      next(result.error);
    }
    req.body = result.data;
    next();
  };
};
