import { Router } from "express";
import { authController } from "./auth.controller";
import chackAuth from "../../middlewares/chackAuth";
import { Role } from "../../../generated/prisma";

const router = Router();
router.post("/register", authController.userRegister);
router.post("/login", authController.userLogin);
router.get(
  "/me",
  chackAuth(Role.ADMIN, Role.DOCTOR, Role.SUPER_ADMIN, Role.PATIENT),
  authController.getMe,
);

router.post("/refresh-token", authController.getNewTokem);

router.post(
  "/change-password",
  chackAuth(Role.ADMIN, Role.DOCTOR, Role.SUPER_ADMIN, Role.PATIENT),
  authController.changePassword,
);

router.post(
  "/logout",
  chackAuth(Role.ADMIN, Role.DOCTOR, Role.SUPER_ADMIN, Role.PATIENT),
  authController.logout,
);

router.post("/email-varification", authController.emailVarification);

router.post("/forgat-password", authController.forgatPassword);
router.post("/reset-password", authController.resetPassword);

router.get("/login/google", authController.googleLogin);
router.get("/google/success", authController.googleLoginSuccess);
router.get("/oauth/error", authController.handleGoogleEror);

export const authRoute = router;
