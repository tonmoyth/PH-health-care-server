import { Router } from "express";
import { doctorController } from "./doctor.controller";
import { zodSchemaForDoctorUpdate } from "./zodSchemaForDoctorUpdate";
import { validation } from "./validation";

const router = Router();

router.get("/", doctorController.getDoctor);
router.get("/:id", doctorController.getSingleDoctor);
// TODO: add zod validation for update doctor
router.patch(
  "/:id",
  validation(zodSchemaForDoctorUpdate),
  doctorController.updateDoctor,
);
router.delete("/:id", doctorController.deleteDoctor);

export const doctorRoute = router;
