import { Router } from "express";
import { specialitiesRoutes } from "../app/modules/Specialities/specialites.routes";
import { authRoute } from "../app/modules/auth/auth.routes";
import { userRouter } from "../app/modules/user/user.routes";
import { doctorRoute } from "../app/modules/doctor/doctor.route";
import { adminRoutes } from "../app/modules/admin/admin.route";
import { superAdminRouter } from "../app/modules/super-admin/superadmin.route";
import { scheduleRoutes } from "../app/modules/schedule/shedule.route";
import { DoctorScheduleRoutes } from "../app/modules/doctorSchedule/doctorSchedule.route";
import { AppointmentRoutes } from "../app/modules/appointment/appointment.route";

const router = Router();

router.use("/specialities", specialitiesRoutes);

router.use("/auth", authRoute);

router.use("/users", userRouter);

router.use("/doctors", doctorRoute);

router.use("/admins", adminRoutes);

router.use("/superadmin", superAdminRouter);

router.use("/schedules", scheduleRoutes);
router.use("/doctor-schedules", DoctorScheduleRoutes);
router.use("/appointments", AppointmentRoutes);

export const indexRoutes = router;
