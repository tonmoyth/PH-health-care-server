import { Router } from "express";
import { specialitiesRoutes } from "../app/modules/Specialities/specialites.routes";

const router = Router();

router.use("/specialities", specialitiesRoutes);

export const indexRoutes = router;
