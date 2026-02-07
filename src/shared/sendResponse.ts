import { Response } from "express";

interface IResponseData<T> {
  httpStatusCode: number;
  seccess: boolean;
  message: string;
  data?: T;
}

export const sendResponse = <T>(
  res: Response,
  responseData: IResponseData<T>,
) => {
  const { httpStatusCode, seccess, message, data } = responseData;
  res.status(httpStatusCode).json({
    seccess,
    message,
    data,
  });
};
