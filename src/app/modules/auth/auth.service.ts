import { UserStatus } from "../../../generated/prisma/enums";
import { auth } from "../../lib/auth";

interface IregisterTypes {
  name: string;
  email: string;
  password: string;
}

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
    throw new Error("User Register field");
  }
  return data;
};

interface IloginTypes {
  email: string;
  password: string;
}

const userLogin = async (payload: IloginTypes) => {
  const { email, password } = payload;
  const data = await auth.api.signInEmail({
    body: {
      email,
      password,
    },
  });

  if (data.user.isDeleted || data.user.status === UserStatus.BLOCKED) {
    throw new Error("user blocked");
  }
  return data;
};

export const authServices = {
  userRegister,
  userLogin,
};
