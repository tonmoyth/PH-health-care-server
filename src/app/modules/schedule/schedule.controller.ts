import { Request, Response } from "express";
import status from "http-status";
import { catchAsyc } from "../../../shared/catch";
import { sendResponse } from "../../../shared/sendResponse";
import { ScheduleService } from "./shedule.service";
import { IQueryParams } from "../../../interface/queryBuilder.interface";

const createSchedule = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;
  const schedule = await ScheduleService.createSchedule(payload);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.CREATED,
    message: "Schedule created successfully",
    data: schedule,
  });
});

const getAllSchedules = catchAsyc(async (req: Request, res: Response) => {
  const query = req.query;
  const result = await ScheduleService.getAllSchedules(query as IQueryParams);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "Schedules retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getScheduleById = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const schedule = await ScheduleService.getScheduleById(id as string);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "Schedule retrieved successfully",
    data: schedule,
  });
});

const updateSchedule = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;
  const updatedSchedule = await ScheduleService.updateSchedule(
    id as string,
    payload,
  );
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "Schedule updated successfully",
    data: updatedSchedule,
  });
});

const deleteSchedule = catchAsyc(async (req: Request, res: Response) => {
  const { id } = req.params;
  await ScheduleService.deleteSchedule(id as string);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "Schedule deleted successfully",
  });
});

export const ScheduleController = {
  createSchedule,
  getAllSchedules,
  getScheduleById,
  updateSchedule,
  deleteSchedule,
};
