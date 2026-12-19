import api from "./api";

import type {
  ActivityReportListParams,
  ActivityReportListResponse,
} from "../types/activity-report.types";

export const activityReportListService = {
  async getReports(
    params: ActivityReportListParams = {},
  ): Promise<ActivityReportListResponse> {
    const response = await api.get<ActivityReportListResponse>(
      "/activity-reports",
      {
        params: {
          page: params.page ?? 1,
          per_page: params.per_page ?? 50,
          ...(params.status ? { status: params.status } : {}),
        },
      },
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Gagal mengambil daftar laporan.",
      );
    }

    return response.data;
  },
};
