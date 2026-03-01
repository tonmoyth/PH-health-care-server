export interface IloginTypes {
  email: string;
  password: string;
}
export interface IregisterTypes {
  name: string;
  email: string;
  password: string;
}

export interface IChangePassword {
  currentPassword: string;
  newPassword: string;
}
