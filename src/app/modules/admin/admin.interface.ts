export interface IAdminUpdate {
  name?: string;
  profilePhoto?: string;
  contactNumber?: string;
}

export interface IAdmin {
  id: string;
  userId: string;
  name: string;
  email: string;
  profilePhoto?: string;
  contactNumber?: string;
  isDeleted: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
