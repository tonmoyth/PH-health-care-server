import status from "http-status";
import AppError from "../../../errorHelers/AppError";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { tokenUtils } from "../../../utils/token";
import { UserStatus } from "../../../generated/prisma";
import { jwtUtils } from "../../../utils/jwt";
import { envVers } from "../../../config/env";
import { JwtPayload } from "jsonwebtoken";
import { IChangePassword, IloginTypes, IregisterTypes } from "./auth.interface";

const userRegister = async (payload: IregisterTypes) => {
  const { name, email, password } = payload;
  const data = await auth.api.signUpEmail({
    body: {
      name,
      email,
      password,
    },
  });

  if (!data.user) {
    throw new AppError(
      status.INTERNAL_SERVER_ERROR,
      "User registration failed. Please try again.",
      "",
    );
  }

  try {
    const patientTX = await prisma.$transaction(async (tx) => {
      return await tx.patient.create({
        data: {
          id: data.user.id,
          userId: data.user.id,
          name: data.user.name,
          email: data.user.email,
        },
      });
    });

    const accesToken = tokenUtils.getToken({
      userId: data.user.id,
      email: data.user.email,
      name: data.user.name,
      role: data.user.role,

      deletedAt: data.user.deletedAt,
      isDeleted: data.user.isDeleted,
      status: data.user.status,
    });

    const refreshToken = tokenUtils.getRefreshToken({
      userId: data.user.id,
      name: data.user.name,
      role: data.user.role,
      email: data.user.email,
      needPasswordChange: data.user.needPasswordChange,
      emailVerified: data.user.emailVerified,
      deletedAt: data.user.deletedAt,
      isDeleted: data.user.isDeleted,
      status: data.user.status,
    });

    return {
      ...data,
      accesToken,
      refreshToken,
      patientTX,
    };
  } catch (error) {
    await prisma.user.delete({
      where: {
        id: data.user.id,
      },
    });
    // throw new Error("Patient creation failed: " + (error as Error).message);
    throw new AppError(
      status.INTERNAL_SERVER_ERROR,
      "Patient creation failed: " + (error as Error).message,
      "",
    );
  }
};

const userLogin = async (payload: IloginTypes) => {
  const { email, password } = payload;
  const data = await auth.api.signInEmail({
    body: {
      email,
      password,
    },
  });

  if (data.user.isDeleted || data.user.status === UserStatus.BLOCKED) {
    throw new AppError(
      status.BAD_REQUEST,
      "Your account is blocked or deleted. Please contact support.",
      "",
    );
  }

  const accesToken = tokenUtils.getToken({
    userId: data.user.id,
    email: data.user.email,
    name: data.user.name,
    role: data.user.role,
    needPasswordChange: data.user.needPasswordChange,
    emailVerified: data.user.emailVerified,
    deletedAt: data.user.deletedAt,
    isDeleted: data.user.isDeleted,
    status: data.user.status,
  });

  const refreshToken = tokenUtils.getRefreshToken({
    userId: data.user.id,
    name: data.user.name,
    role: data.user.role,
    email: data.user.email,
    deletedAt: data.user.deletedAt,
    isDeleted: data.user.isDeleted,
    status: data.user.status,
  });

  return {
    ...data,
    accesToken,
    refreshToken,
  };
};

const getMe = async (userId: string) => {
  return await prisma.user.findUnique({
    where: { id: userId },
    include: {
      patient: true,
      doctor: {
        include: {
          doctorSpecialities: true,
        },
      },
      admin: true,
      superAdmin: true,
    },
  });
};

const getNewTokem = async (refreshToken: string, sessionToken: string) => {
  const getRefreshToken = await jwtUtils.verifyToken(
    refreshToken,
    envVers.JWT_REFRESH_SECRET_KEY,
  );

  const session = await prisma.session.findUnique({
    where: {
      token: sessionToken,
    },
  });

  if (!session) {
    throw new AppError(status.UNAUTHORIZED, "Invalid session token.", "");
  }

  if (!getRefreshToken) {
    throw new AppError(
      status.UNAUTHORIZED,
      "Invalid refresh token. Please login again.",
      "",
    );
  }

  const data = getRefreshToken.data as JwtPayload;

  const getAccesToken = tokenUtils.getToken({
    userId: data.userId,
    email: data.email,
    name: data.name,
    role: data.role,

    deletedAt: data.deletedAt,
    isDeleted: data.isDeleted,
    status: data.status,
  });

  const getRefresh = tokenUtils.getRefreshToken({
    userId: data.userId,
    name: data.name,
    role: data.role,
    email: data.email,
    deletedAt: data.deletedAt,
    isDeleted: data.isDeleted,
    status: data.status,
  });

  const updateSessionTime = await prisma.session.update({
    where: {
      token: sessionToken,
    },
    data: {
      token: sessionToken,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // Extend session for another 24 hours
    },
  });

  return {
    accesToken: getAccesToken,
    refreshToken: getRefresh,
    sessionToken: updateSessionTime,
  };
};

const changePassword = async (payload: IChangePassword, session: string) => {
  const getSession = await auth.api.getSession({
    headers: new Headers({
      Authorization: `Bearer ${session}`,
    }),
  });

  if (!getSession?.user) {
    throw new AppError(status.UNAUTHORIZED, "Invalid session token.", "");
  }

  const { currentPassword, newPassword } = payload;

  const result = await auth.api.changePassword({
    body: {
      currentPassword,
      newPassword,
      revokeOtherSessions: true,
    },
    headers: {
      Authorization: `Bearer ${session}`,
    },
  });

  if (getSession.user.needPasswordChange) {
    await prisma.user.update({
      where: {
        id: getSession.user.id,
      },
      data: {
        needPasswordChange: false,
      },
    });
  }

  const accesToken = tokenUtils.getToken({
    userId: getSession.user.id,
    email: getSession.user.email,
    name: getSession.user.name,
    role: getSession.user.role,

    deletedAt: getSession.user.deletedAt,
    isDeleted: getSession.user.isDeleted,
    status: getSession.user.status,
  });

  const refreshToken = tokenUtils.getRefreshToken({
    userId: getSession.user.id,
    name: getSession.user.name,
    role: getSession.user.role,
    email: getSession.user.email,
    deletedAt: getSession.user.deletedAt,
    isDeleted: getSession.user.isDeleted,
    status: getSession.user.status,
  });

  return {
    ...result,
    accesToken,
    refreshToken,
  };
};

const logout = async (sessionToken: string) => {
  return await auth.api.signOut({
    headers: new Headers({
      Authorization: `Bearer ${sessionToken}`,
    }),
  });
};

const emailVarification = async (email: string, otp: string) => {
  const result = await auth.api.verifyEmailOTP({
    body: {
      email,
      otp,
    },
  });

  if (result.status && !result.user.emailVerified) {
    await prisma.user.update({
      where: {
        email,
      },
      data: {
        emailVerified: true,
      },
    });
  }
};

const forgatPassword = async (email: string) => {
  const isUserExist = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!isUserExist) {
    throw new AppError(
      status.BAD_REQUEST,
      "User with this email does not exist.",
      "",
    );
  }

  if (isUserExist.isDeleted || isUserExist.status === UserStatus.BLOCKED) {
    throw new AppError(
      status.BAD_REQUEST,
      "Your account is blocked or deleted. Please contact support.",
      "",
    );
  }

  const result = await auth.api.requestPasswordResetEmailOTP({
    body: {
      email,
    },
  });

  return result;
};

const resetPassword = async (
  email: string,
  otp: string,
  newPassword: string,
) => {
  const isUserExist = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!isUserExist) {
    throw new AppError(
      status.BAD_REQUEST,
      "User with this email does not exist.",
      "",
    );
  }

  if (isUserExist.isDeleted || isUserExist.status === UserStatus.BLOCKED) {
    throw new AppError(
      status.BAD_REQUEST,
      "Your account is blocked or deleted. Please contact support.",
      "",
    );
  }

  await auth.api.resetPasswordEmailOTP({
    body: {
      email,
      otp,
      password: newPassword,
    },
  });

  if (isUserExist.needPasswordChange) {
    await prisma.user.update({
      where: {
        email,
      },
      data: {
        needPasswordChange: false,
      },
    });
  }

  await prisma.session.deleteMany({
    where: {
      userId: isUserExist.id,
    },
  });
};

const googleLoginSuccess = async (user: Record<string, any>) => {
  const isExistPatient = await prisma.patient.findUnique({
    where: {
      userId: user.id,
    },
  });

  if (!isExistPatient) {
    await prisma.patient.create({
      data: {
        id: user.id,
        userId: user.id,
        name: user.name,
        email: user.email,
      },
    });
  }

  const accesToken = tokenUtils.getToken({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  const refreshToken = tokenUtils.getRefreshToken({
    userId: user.id,
    name: user.name,
    role: user.role,
    email: user.email,
  });

  return {
    accesToken,
    refreshToken,
  };
};

export const authServices = {
  userRegister,
  userLogin,
  getMe,
  getNewTokem,
  changePassword,
  logout,
  emailVarification,
  forgatPassword,
  resetPassword,
  googleLoginSuccess,
};
