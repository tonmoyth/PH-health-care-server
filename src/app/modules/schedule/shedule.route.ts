import { Router } from "express";

import chackAuth from "../../middlewares/chackAuth";
import { Role } from "../../../generated/prisma";
import { zodValidation } from "../../middlewares/zodValidation";
import { ScheduleValidation } from "./shedule.validation";
import { ScheduleController } from "./schedule.controller";

const router = Router();

router.post(
  "/",
  chackAuth(Role.ADMIN, Role.SUPER_ADMIN),
  zodValidation(ScheduleValidation.createScheduleZodSchema),
  ScheduleController.createSchedule,
);
router.get(
  "/",
  chackAuth(Role.ADMIN, Role.SUPER_ADMIN, Role.DOCTOR),
  ScheduleController.getAllSchedules,
);
router.get(
  "/:id",
  chackAuth(Role.ADMIN, Role.SUPER_ADMIN, Role.DOCTOR),
  ScheduleController.getScheduleById,
);
router.patch(
  "/:id",
  chackAuth(Role.ADMIN, Role.SUPER_ADMIN),
  zodValidation(ScheduleValidation.updateScheduleZodSchema),
  ScheduleController.updateSchedule,
);
router.delete(
  "/:id",
  chackAuth(Role.ADMIN, Role.SUPER_ADMIN),
  ScheduleController.deleteSchedule,
);

export const scheduleRoutes = router;
