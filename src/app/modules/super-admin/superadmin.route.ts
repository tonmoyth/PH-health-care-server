import { Router } from "express";
import { superAdminController } from "./superadmin.controller";
import chackAuth from "../../middlewares/chackAuth";

import { zodValidation } from "../../middlewares/zodValidation";
import { updateSuperAdminSchema } from "./superadmin.validation";
import { Role } from "../../../generated/prisma";

const router = Router();

router.get(
  "/",
  chackAuth(Role.SUPER_ADMIN),
  superAdminController.getAllSuperAdmin,
);
router.get(
  "/:id",
  chackAuth(Role.SUPER_ADMIN),
  superAdminController.getSingleSuperAdmin,
);
router.patch(
  "/:id",
  chackAuth(Role.SUPER_ADMIN),
  zodValidation(updateSuperAdminSchema),
  superAdminController.updateSuperAdmin,
);
router.delete("/:id", superAdminController.deleteSuperAdmin);

export const superAdminRouter = router;
