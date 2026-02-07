import { Router } from "express";
import { specialitiesRoutes } from "../app/modules/Specialities/specialites.routes";
import { authRoute } from "../app/modules/auth/auth.routes";

const router = Router();

router.use("/specialities", specialitiesRoutes);

router.use("/auth", authRoute);

export const indexRoutes = router;
