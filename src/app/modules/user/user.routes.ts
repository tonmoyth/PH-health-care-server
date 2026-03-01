import { Router } from "express";
import { userController } from "./user.controller";

import { zodValidation } from "../../middlewares/zodValidation";
import {
  zodSchemaForCreateAdmin,
  zodSchemaForCreateDoctor,
  zodSchemaForCreateSuperAdmin,
} from "./zodValidationSchema";

import chackAuth from "../../middlewares/chackAuth";
import { Role } from "../../../generated/prisma";

const router = Router();

router.post(
  "/create-doctor",
  zodValidation(zodSchemaForCreateDoctor),
  // chackAuth(Role.SUPER_ADMIN, Role.ADMIN),
  userController.createDoctor,
);

router.post(
  "/create-admin",
  zodValidation(zodSchemaForCreateAdmin),
  chackAuth(Role.SUPER_ADMIN),
  userController.createAdmin,
);

router.post(
  "/create-super-admin",
  zodValidation(zodSchemaForCreateSuperAdmin),
  chackAuth(Role.SUPER_ADMIN),
  userController.createSuperAdmin,
);

export const userRouter = router;
