import { Router } from "express";
import chackAuth from "../../middlewares/chackAuth";
import { Role } from "../../../generated/prisma";
import { DoctorScheduleController } from "./doctorSchedule.controller";

const router = Router();

router.post(
  "/create-my-doctor-schedule",
  chackAuth(Role.DOCTOR),
  DoctorScheduleController.createMyDoctorSchedule,
);
router.get(
  "/my-doctor-schedules",
  chackAuth(Role.DOCTOR),
  DoctorScheduleController.getMyDoctorSchedules,
);
router.get(
  "/",
  chackAuth(Role.ADMIN, Role.SUPER_ADMIN),
  DoctorScheduleController.getAllDoctorSchedules,
);
router.get(
  "/:doctorId/schedule/:scheduleId",
  chackAuth(Role.ADMIN, Role.SUPER_ADMIN),
  DoctorScheduleController.getDoctorScheduleById,
);
router.patch(
  "/update-my-doctor-schedule",
  chackAuth(Role.DOCTOR),
  DoctorScheduleController.updateMyDoctorSchedule,
);
router.delete(
  "/delete-my-doctor-schedule/:id",
  chackAuth(Role.DOCTOR),
  DoctorScheduleController.deleteMyDoctorSchedule,
);

export const DoctorScheduleRoutes = router;
