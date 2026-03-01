import { Router } from "express";
import { specialityControllers } from "./specialities.controller";
import chackAuth from "../../middlewares/chackAuth";
import { Role } from "../../../generated/prisma";
import { multerUpload } from "../../../config/multer";
import { zodValidation } from "../../middlewares/zodValidation";
import { specialityZodSchema } from "./zodSchema";

const router = Router();

router.get(
  "/",
  // chackAuth(Role.PATIENT, Role.ADMIN, Role.SUPER_ADMIN),
  specialityControllers.getSpecialites,
);

router.post(
  "/",
  // chackAuth(Role.SUPER_ADMIN, Role.ADMIN),
  multerUpload.single("file"),
  zodValidation(specialityZodSchema),
  specialityControllers.createSpecialites,
);

router.patch(
  "/:id",
  chackAuth(Role.SUPER_ADMIN, Role.ADMIN),
  specialityControllers.updateSpecialites,
);
router.delete(
  "/:id",
  chackAuth(Role.SUPER_ADMIN, Role.ADMIN),
  specialityControllers.deleteSpecialites,
);

export const specialitiesRoutes = router;
