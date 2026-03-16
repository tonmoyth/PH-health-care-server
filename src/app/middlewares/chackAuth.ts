import { NextFunction, Request, Response } from "express";

import { cookieUtil } from "../../utils/cookie";
import AppError from "../../errorHelers/AppError";
import { prisma } from "../lib/prisma";
import { Role, UserStatus } from "../../generated/prisma";
import { jwtUtils } from "../../utils/jwt";
import { envVers } from "../../config/env";

const chackAuth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const session = cookieUtil.getCookie(req, "better-auth.session_token");
      console.log(session);

      if (!session) {
        throw new AppError(
          401,
          "Unauthorized, please login to access this resource",
        );
      }

      const isExistUser = await prisma.session.findFirst({
        where: {
          token: session,
          expiresAt: {
            gt: new Date(),
          },
        },
        include: {
          user: true,
        },
      });

      if (
        isExistUser?.user.isDeleted === true ||
        isExistUser?.user.status === UserStatus.BLOCKED
      ) {
        throw new AppError(
          403,
          "Forbidden, your account is blocked or deleted, please contact support",
        );
      }

      const currentDate = new Date();
      const expriesAt = new Date(isExistUser?.expiresAt!);
      const createAt = new Date(isExistUser?.createdAt!);

      const sessionLifetime = expriesAt?.getTime()! - createAt?.getTime()!;
      const timeRemaining = expriesAt?.getTime()! - currentDate.getTime();
      const parsentage = (timeRemaining! / sessionLifetime) * 100;

      if (parsentage < 20) {
        res.setHeader("x-session-refreshing", "true");
        res.setHeader("x-session-expireAt", expriesAt?.toISOString()!);
        res.setHeader("x-session-remaining", timeRemaining?.toString()!);

        console.log("session is expiring soon, refreshing session");
      }

      if (roles.length > 0 && !roles.includes(isExistUser?.user.role!)) {
        throw new AppError(
          403,
          "Forbidden, you don't have permission to access this resource",
        );
      }

      // verify access token
      const accessToken = cookieUtil.getCookie(req, "accessToken");

      if (!accessToken) {
        throw new AppError(
          401,
          "Unauthorized, please login to access this resource",
        );
      }

      const isValidAccessToken = jwtUtils.verifyToken(
        accessToken,
        envVers.JWT_SECRET_KEY,
      );

      if (!isValidAccessToken) {
        throw new AppError(
          401,
          "Unauthorized, please login to access this resource",
        );
      }

      // Attach user information to the request object
      req.user = {
        id: isExistUser?.user.id!,
        email: isExistUser?.user.email!,
        role: isExistUser?.user.role!,
      };

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default chackAuth;
