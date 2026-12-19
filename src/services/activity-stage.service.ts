import type {
  ActivityStage,
  ActivityStageResponse,
} from "../types/activity-stage.types";
import api from "./api";

export const activityStageService = {
  async getActivityStages(): Promise<ActivityStage[]> {
    const response = await api.get<ActivityStageResponse>("/activity-stages");

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Gagal mengambil tahapan kegiatan.",
      );
    }

    return Array.isArray(response.data.data) ? response.data.data : [];
  },
};
