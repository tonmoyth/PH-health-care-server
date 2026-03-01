import { Router } from "express";
import chackAuth from "../../middlewares/chackAuth";
import { Role } from "../../../generated/prisma";
import { AppointmentController } from "./appointment.controller";

const router = Router();

router.post(
  "/book-appointment",
  chackAuth(Role.PATIENT),
  AppointmentController.bookAppointment,
);
router.get(
  "/my-appointments",
  chackAuth(Role.PATIENT, Role.DOCTOR),
  AppointmentController.getMyAppointments,
);
router.patch(
  "/change-appointment-status/:id",
  chackAuth(Role.PATIENT, Role.DOCTOR, Role.ADMIN, Role.SUPER_ADMIN),
  AppointmentController.changeAppointmentStatus,
);
router.get(
  "/my-single-appointment/:id",
  chackAuth(Role.PATIENT, Role.DOCTOR),
  AppointmentController.getMySingleAppointment,
);
router.get(
  "/all-appointments",
  chackAuth(Role.ADMIN, Role.SUPER_ADMIN),
  AppointmentController.getAllAppointments,
);
router.post(
  "/book-appointment-with-pay-later",
  chackAuth(Role.PATIENT),
  AppointmentController.bookAppointmentWithPayLater,
);
router.post(
  "/initiate-payment/:id",
  chackAuth(Role.PATIENT),
  AppointmentController.initiatePayment,
);

export const AppointmentRoutes = router;
