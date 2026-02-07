import { Router } from "express";
import { specialityControllers } from "./specialities.controller";

const router = Router();

router.get("/", specialityControllers.getSpecialites);
router.post("/", specialityControllers.createSpecialites);
router.patch("/:id", specialityControllers.updateSpecialites);
router.delete("/:id", specialityControllers.deleteSpecialites);

export const specialitiesRoutes = router;
