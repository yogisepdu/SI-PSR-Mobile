import type {
  ActivityBudgetData,
  ActivityBudgetResponse,
} from "../types/activity-budget.types";
import api from "./api";

export const activityBudgetService = {
  async getBudget(
    assignmentId: number,
    activityStageId: number,
  ): Promise<ActivityBudgetData> {
    const response = await api.get<ActivityBudgetResponse>(
      `/assignments/${assignmentId}/activity-stages/${activityStageId}/budget`,
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Gagal mengambil anggaran kegiatan.",
      );
    }

    return response.data.data;
  },
};
