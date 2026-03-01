import { JwtPayload, SignOptions } from "jsonwebtoken";
import { jwtUtils } from "./jwt";
import { envVers } from "../config/env";
import { Response } from "express";
import { cookieUtil } from "./cookie";

const getToken = (payload: JwtPayload) => {
  const accessToken = jwtUtils.createToken(payload, envVers.JWT_SECRET_KEY, {
    expiresIn: envVers.JWT_EXPIRES_IN,
  } as SignOptions);
  return accessToken;
};

const getRefreshToken = (payload: JwtPayload) => {
  const refreshToken = jwtUtils.createToken(
    payload,
    envVers.JWT_REFRESH_SECRET_KEY,
    { expiresIn: envVers.JWT_REFRESH_EXPIRES_IN } as SignOptions,
  );
  return refreshToken;
};

const setTokenCookie = (res: Response, token: string) => {
  cookieUtil.setCookie(res, "access-token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
    maxAge: 2 * 24 * 60 * 60 * 1000,
  });
};

const setRefreshTokenCookie = (res: Response, token: string) => {
  cookieUtil.setCookie(res, "refres_token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const setBetterAuthSession = (res: Response, session: string) => {
  cookieUtil.setCookie(res, "better-auth.session-token", session, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const tokenUtils = {
  getToken,
  getRefreshToken,
  setTokenCookie,
  setRefreshTokenCookie,
  setBetterAuthSession,
};
