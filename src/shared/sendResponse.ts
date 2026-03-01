import { Response } from "express";

interface IMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface IResponseData<T> {
  httpStatusCode: number;
  seccess: boolean;
  message: string;
  data?: T;
  meta?: IMeta;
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
