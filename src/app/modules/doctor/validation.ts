import { NextFunction, Request, Response } from "express";
import z from "zod";

export const validation = (updateSchema: z.ZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    console.log("Request body before validation:", req.body);
    const result = await updateSchema.safeParse(req.body);
    if (!result.success) {
      return next(result.error);
    }
    req.body = result.data;
    console.log("Validated data:", req.body);
    next();
  };
};
