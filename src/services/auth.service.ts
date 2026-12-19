import { authStorage } from "../storage/auth.storage";
import api, { setAuthToken } from "./api";

import type {
  AuthUser,
  LoginPayload,
  LoginResponse,
  ProfileResponse,
} from "../types/auth.types";

export const authService = {
  // Login pengguna
  async login(payload: LoginPayload): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/auth/login", payload);

    const result = response.data;

    if (!result.success || !result.data?.token) {
      throw new Error(result.message || "Login gagal.");
    }

    if (result.data.user.role !== "petugas") {
      throw new Error("Aplikasi mobile hanya dapat digunakan oleh Petugas.");
    }

    await authStorage.saveToken(result.data.token);
    setAuthToken(result.data.token);

    await authStorage.saveToken(result.data.token);
    setAuthToken(result.data.token);

    return result;
  },

  // Mengambil profil pengguna
  async getMe(): Promise<AuthUser> {
    const response = await api.get<ProfileResponse>("/auth/me");

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  },

  // Logout pengguna
  async logout(): Promise<void> {
    try {
      await api.post("/auth/logout");
    } finally {
      setAuthToken(null);
      await authStorage.removeToken();
    }
  },

  // Memulihkan sesi login

  async restoreSession(): Promise<boolean> {
    const token = await authStorage.getToken();

    if (!token) {
      return false;
    }

    setAuthToken(token);

    try {
      const user = await this.getMe();

      if (user.role !== "petugas") {
        await this.logout();
        return false;
      }

      return true;
    } catch (error: any) {
      const status = error.response?.status;

      // Token ditolak atau akun tidak memiliki akses.
      if (status === 401 || status === 403) {
        setAuthToken(null);
        await authStorage.removeToken();
        return false;
      }

      // Gangguan jaringan atau server:
      // pertahankan token agar bisa dicoba kembali.
      return false;
    }
  },
};
