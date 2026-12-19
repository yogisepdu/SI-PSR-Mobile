export type UserRole = "petugas" | "admin" | "super_admin";

export type LoginPayload = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  is_active?: boolean;
};

export type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    token: string;
    token_type: string;
  };
};

export type ProfileResponse = {
  success: boolean;
  message: string;
  data: AuthUser;
};
