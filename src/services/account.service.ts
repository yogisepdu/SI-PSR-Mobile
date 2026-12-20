import api from "./api";

type ChangePasswordPayload = {
  current_password: string;
  new_password: string;
  new_password_confirmation: string;
};

type ChangePasswordResponse = {
  success: boolean;
  message: string;
};

export const accountService = {
  async changePassword(
    payload: ChangePasswordPayload,
  ): Promise<ChangePasswordResponse> {
    const response = await api.put<ChangePasswordResponse>(
      "/auth/change-password",
      payload,
    );

    if (!response.data.success) {
      throw new Error(response.data.message || "Gagal mengubah password.");
    }

    return response.data;
  },
};
