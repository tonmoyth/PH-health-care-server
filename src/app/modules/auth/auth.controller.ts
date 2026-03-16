import { Request, Response } from "express";
import { catchAsyc } from "../../../shared/catch";
import { authServices } from "./auth.service";
import { sendResponse } from "../../../shared/sendResponse";
import { tokenUtils } from "../../../utils/token";
import AppError from "../../../errorHelers/AppError";
import status from "http-status";
import { cookieUtil } from "../../../utils/cookie";
import { envVers } from "../../../config/env";
import { auth } from "../../lib/auth";

const userRegister = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await authServices.userRegister(payload);
  console.log(result);
  const { accesToken, refreshToken, token, ...rest } = result;
  console.log(token);

  tokenUtils.setTokenCookie(res, accesToken);
  tokenUtils.setRefreshTokenCookie(res, refreshToken);
  tokenUtils.setBetterAuthSession(res, token as string);

  sendResponse(res, {
    seccess: true,
    httpStatusCode: 201,
    message: "User Register Succesfully",
    data: {
      accesToken,
      refreshToken,
      token,
      ...rest,
    },
  });
});

const userLogin = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await authServices.userLogin(payload);
  const { accesToken, refreshToken, token, ...rest } = result;

  tokenUtils.setTokenCookie(res, accesToken);
  tokenUtils.setRefreshTokenCookie(res, refreshToken);
  tokenUtils.setBetterAuthSession(res, token);

  sendResponse(res, {
    seccess: true,
    httpStatusCode: 200,
    message: "User Login Succesfully",
    data: result,
  });
});

const getMe = catchAsyc(async (req: Request, res: Response) => {
  const userId = req.user?.id!;
  const result = await authServices.getMe(userId);

  sendResponse(res, {
    seccess: true,
    httpStatusCode: 200,
    message: "User Info Retrived Succesfully",
    data: result,
  });
});

const getNewTokem = catchAsyc(async (req: Request, res: Response) => {
  const getRefreshToken = req.cookies["refres_token"];

  const betterAuthSessionToken = req.cookies["better-auth.session-token"];

  if (!getRefreshToken && !betterAuthSessionToken) {
    throw new AppError(
      status.BAD_REQUEST,
      "refres token and better auth token must required",
    );
  }

  const result = await authServices.getNewTokem(
    getRefreshToken,
    betterAuthSessionToken,
  );

  const { accesToken, refreshToken, sessionToken } = result;

  tokenUtils.setTokenCookie(res, accesToken);
  tokenUtils.setRefreshTokenCookie(res, refreshToken);
  tokenUtils.setBetterAuthSession(res, sessionToken.token as string);

  sendResponse(res, {
    seccess: true,
    httpStatusCode: 200,
    message: "New Token Generated Successfully",
    data: result,
  });
});

const changePassword = catchAsyc(async (req: Request, res: Response) => {
  const payload = req.body;

  const sessionToken = req.cookies["better-auth.session-token"];

  if (!sessionToken) {
    throw new AppError(
      status.UNAUTHORIZED,
      "Session token is required to change password.",
    );
  }
  const result = await authServices.changePassword(payload, sessionToken);

  const { accesToken, refreshToken, token } = result;

  tokenUtils.setTokenCookie(res, accesToken);
  tokenUtils.setRefreshTokenCookie(res, refreshToken);
  tokenUtils.setBetterAuthSession(res, token as string);

  sendResponse(res, {
    seccess: true,
    httpStatusCode: 200,
    message: "Password changed successfully.",
    data: result,
  });
});

const logout = catchAsyc(async (req: Request, res: Response) => {
  const sessionToken = req.cookies["better-auth.session-token"];

  if (!sessionToken) {
    throw new AppError(
      status.UNAUTHORIZED,
      "Session token is required to logout.",
    );
  }
  await authServices.logout(sessionToken);

  cookieUtil.clearCookie(res, "access-token", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  cookieUtil.clearCookie(res, "refres_token", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  cookieUtil.clearCookie(res, "better-auth.session-token", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  sendResponse(res, {
    seccess: true,
    httpStatusCode: 200,
    message: "User logged out successfully.",
  });
});

const emailVarification = catchAsyc(async (req: Request, res: Response) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    throw new AppError(status.BAD_REQUEST, "Email and OTP are required.");
  }

  await authServices.emailVarification(email, otp);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: 200,
    message: "Email verified successfully.",
  });
});

const forgatPassword = catchAsyc(async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    throw new AppError(status.BAD_REQUEST, "Email is required.");
  }

  await authServices.forgatPassword(email);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "OTP sent to email if the user exists.",
  });
});

const resetPassword = catchAsyc(async (req: Request, res: Response) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    throw new AppError(
      status.BAD_REQUEST,
      "Email, OTP and new password are required.",
    );
  }
  await authServices.resetPassword(email, otp, newPassword);
  sendResponse(res, {
    seccess: true,
    httpStatusCode: status.OK,
    message: "Password reset successfully.",
  });
});

// /api/v1/auth/login/google?redirect=/profile
const googleLogin = catchAsyc(async (req: Request, res: Response) => {
  const redirectPath = (req.query.redirect as string) || "/dashboard";

  const encodedRedirectPath = encodeURIComponent(redirectPath as string);

  const callbackURI = `${envVers.BETTER_AUTH_URL}/api/v1/auth/google/success?redirect=${encodedRedirectPath}`;

  res.render("googleRedirect", {
    callbackURL: callbackURI,
    betterAuthUrl: envVers.BETTER_AUTH_URL,
  });
});

const googleLoginSuccess = catchAsyc(async (req: Request, res: Response) => {
  const redirectPath = (req.query.redirect as string) || "/dashboard";

  const session = req.cookies["better-auth.session_token"];

  if (!session) {
    return res.redirect(
      `${envVers.FRONTEND_URL}/login?error=Google login failed. No session token found.`,
    );
  }

  const verifiedSession = await auth.api.getSession({
    headers: {
      cookie: `better-auth.session_token=${session}`,
    },
  });

  if (!verifiedSession) {
    return res.redirect(
      `${envVers.FRONTEND_URL}/login?error=Google login failed. Invalid session token.`,
    );
  }

  if (verifiedSession && !verifiedSession.user) {
    return res.redirect(
      `${envVers.FRONTEND_URL}/login?error=Google login failed. User not found.`,
    );
  }

  const result = await authServices.googleLoginSuccess(verifiedSession.user);

  const { accesToken, refreshToken } = result;

  tokenUtils.setTokenCookie(res, accesToken);
  tokenUtils.setRefreshTokenCookie(res, refreshToken);

  const isValidRedirectPath =
    redirectPath.startsWith("/") && !redirectPath.startsWith("//");
  const finalRedirectPath = isValidRedirectPath ? redirectPath : "/dashboard";
  res.redirect(`${envVers.FRONTEND_URL}${finalRedirectPath}`);
});

const handleGoogleEror = catchAsyc(async (req: Request, res: Response) => {
  const error =
    (req.query.error as string) ||
    "Google login failed. An unknown error occurred.";
  res.redirect(`${envVers.FRONTEND_URL}/login?error=${error}`);
});

export const authController = {
  userRegister,
  userLogin,
  getMe,
  getNewTokem,
  changePassword,
  logout,
  emailVarification,
  forgatPassword,
  resetPassword,
  googleLogin,
  googleLoginSuccess,
  handleGoogleEror,
};
