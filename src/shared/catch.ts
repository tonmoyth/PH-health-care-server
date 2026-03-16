import { NextFunction, Request, RequestHandler, Response } from "express";

export const catchAsyc = (fn: RequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } catch (error: any) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Somthing wrong, Please try again",
        error: error.message,
      });
    }
  };
};
