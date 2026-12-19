import api from "./api";

import type {
  DashboardAssignment,
  DashboardData,
  DashboardReport,
} from "../types/dashboard.types";

import type { AuthUser } from "../types/auth.types";

type ApiListResponse<T> = {
  success: boolean;
  message: string;
  data:
    | T[]
    | {
        data?: T[];
      };
};

type ProfileResponse = {
  success: boolean;
  message: string;
  data: AuthUser;
};

function extractList<T>(responseData: ApiListResponse<T>): T[] {
  if (Array.isArray(responseData.data)) {
    return responseData.data;
  }

  if (responseData.data && Array.isArray(responseData.data.data)) {
    return responseData.data.data;
  }

  return [];
}

export const dashboardService = {
  async getDashboard(): Promise<{
    user: AuthUser;
    statistics: DashboardData;
  }> {
    const [profileResponse, assignmentResponse, reportResponse] =
      await Promise.all([
        api.get<ProfileResponse>("/auth/me"),

        api.get<ApiListResponse<DashboardAssignment>>("/assignments", {
          params: {
            per_page: 50,
            page: 1,
          },
        }),

        api.get<ApiListResponse<DashboardReport>>("/activity-reports", {
          params: {
            per_page: 50,
            page: 1,
          },
        }),
      ]);

    const user = profileResponse.data.data;

    const assignments = extractList(assignmentResponse.data);

    const reports = extractList(reportResponse.data);

    // Menghitung petani unik.
    const farmerIds = new Set(
      assignments
        .map((item) => item.farmer?.id)
        .filter((id): id is number => typeof id === "number"),
    );

    // Menghitung seluruh lahan unik.
    const landIds = new Set(
      assignments.flatMap((item) =>
        Array.isArray(item.lands)
          ? item.lands
              .map((land) => land.id)
              .filter((id): id is number => typeof id === "number")
          : [],
      ),
    );

    const statistics: DashboardData = {
      farmerCount: farmerIds.size,
      landCount: landIds.size,

      pendingReviewCount: reports.filter((item) => item.status === "submitted")
        .length,

      approvedCount: reports.filter((item) => item.status === "approved")
        .length,
    };

    return {
      user,
      statistics,
    };
  },
};
