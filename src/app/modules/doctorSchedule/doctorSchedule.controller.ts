import { Request, Response } from "express";
import status from "http-status";
import { catchAsyc } from "../../../shared/catch";
import { sendResponse } from "../../../shared/sendResponse";
import { IQueryParams } from "../../../interface/queryBuilder.interface";
import { DoctorScheduleService } from "./doctorSchedule.service";
import { RequestUser } from "../../../interface/requestUser.interface";

const createMyDoctorSchedule = catchAsyc(
  async (req: Request, res: Response) => {
    const payload = req.body;
    const user = req.user;
    const doctorSchedule = await DoctorScheduleService.createMyDoctorSchedule(
      user as RequestUser,
      payload,
    );
    sendResponse(res, {
      seccess: true,
      httpStatusCode: status.CREATED,
      message: "Doctor schedule created successfully",
      data: doctorSchedule,
    });
  },
);

const getMyDoctorSchedules = catchAsyc(async (req: Request, res: Response) => {
  const user = req.user;
  const query = req.query;
  const result = await DoctorScheduleService.getMyDoctorSchedules(
    user as RequestUser,
    query as IQueryParams,
  );
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "Doctor schedules retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getAllDoctorSchedules = catchAsyc(async (req: Request, res: Response) => {
  const query = req.query;
  const result = await DoctorScheduleService.getAllDoctorSchedules(
    query as IQueryParams,
  );
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "All doctor schedules retrieved successfully",
    data: result.data,
    meta: result.meta,
  });
});

const getDoctorScheduleById = catchAsyc(async (req: Request, res: Response) => {
  const doctorId = req.params.doctorId;
  const scheduleId = req.params.scheduleId;
  const doctorSchedule = await DoctorScheduleService.getDoctorScheduleById(
    doctorId as string,
    scheduleId as string,
  );
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "Doctor schedule retrieved successfully",
    data: doctorSchedule,
  });
});

const updateMyDoctorSchedule = catchAsyc(
  async (req: Request, res: Response) => {
    const payload = req.body;
    const user = req.user;
    const updatedDoctorSchedule =
      await DoctorScheduleService.updateMyDoctorSchedule(
        user as RequestUser,
        payload,
      );
    sendResponse(res, {
      seccess: true,
      httpStatusCode: status.OK,
      message: "Doctor schedule updated successfully",
      data: updatedDoctorSchedule,
    });
  },
);

const deleteMyDoctorSchedule = catchAsyc(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const user = req.user;
    await DoctorScheduleService.deleteMyDoctorSchedule(
      id as string,
      user as RequestUser,
    );
    sendResponse(res, {
      seccess: true,
      httpStatusCode: status.OK,
      message: "Doctor schedule deleted successfully",
    });
  },
);

export const DoctorScheduleController = {
  createMyDoctorSchedule,
  getMyDoctorSchedules,
  getAllDoctorSchedules,
  getDoctorScheduleById,
  updateMyDoctorSchedule,
  deleteMyDoctorSchedule,
};
