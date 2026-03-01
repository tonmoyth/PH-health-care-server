import { Router } from "express";
import { adminController } from "./admin.controller";
import { zodValidation } from "../../middlewares/zodValidation";
import { zodSchemaForUpdateAdmin } from "./admin.validation";

const router = Router();

// Get all admins
router.get("/", adminController.getAdmins);

// // Get single admin
router.get("/:id", adminController.getSingleAdmin);

// // Update admin
router.patch(
  "/:id",
  zodValidation(zodSchemaForUpdateAdmin),
  adminController.updateAdmin,
);

// // Delete admin
router.delete("/:id", adminController.deleteAdmin);

export const adminRoutes = router;
