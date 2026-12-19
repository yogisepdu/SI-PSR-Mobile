import type { ExecutionPhoto } from "../components/execution/ExecutionPhotoPicker";
import api from "./api";

// =========================================================
// PAYLOAD
// =========================================================

export type CreateActivityReportPayload = {
  assignment_id: number;
  land_id: number;
  activity_stage_id: number;
  report_date: string;
  notes: string | null;
};

export type ActivityReportItemPayload = {
  activity_id: number;
  volume: number;
  notes: string | null;
};

// =========================================================
// RESPONSE TYPES
// =========================================================

export type ActivityReportPhotoResponse = {
  id: number;
  file_path: string;
  url: string;
  original_name: string;
  mime_type: string;
  file_size: number;
  caption: string | null;
  taken_at: string | null;
  latitude: number | string | null;
  longitude: number | string | null;
  sort_order: number;
  created_at: string;
};

export type ActivityReportDetailResponse = {
  id: number;
  uuid: string;
  status: "draft" | "submitted" | "approved" | "rejected";
  report_date: string;
  notes: string | null;

  assignment: {
    id: number;
  };

  farmer: {
    id: number;
    name: string;
    farmer_group?: {
      id: number;
      name: string;
    } | null;
  };

  land: {
    id: number;
    field_number: string;
    area: number | string;
  };

  activity_stage: {
    id: number;
    code: string;
    name: string;
  };

  items: {
    id: number;
    activity_id: number;
    activity: {
      code: string;
      name: string;
    };
    volume: number | string;
    unit: string;
    notes: string | null;
    photos: ActivityReportPhotoResponse[];
  }[];

  submitted_at: string | null;
  reviewed_at: string | null;
  review_notes: string | null;
  created_at: string;
  updated_at: string;
};

export type ActivityReportDetailApiResponse = {
  success: boolean;
  message: string;
  data: ActivityReportDetailResponse;
};

export type ActivityReportItemResponse = {
  id: number;
  activity_id: number;
  activity: {
    code: string;
    name: string;
  };
  volume: number | string;
  unit: string;
  notes: string | null;
  photos?: ActivityReportPhotoResponse[];
};

export type ActivityReportDetail = {
  id: number;
  uuid: string;
  status: "draft" | "submitted" | "approved" | "rejected";
  report_date: string;
  notes: string | null;
  assignment: {
    id: number;
  };
  farmer: {
    id: number;
    name: string;
    farmer_group: {
      id: number;
      name: string;
    } | null;
  };
  land: {
    id: number;
    field_number: string;
    area: number | string;
  };
  activity_stage: {
    id: number;
    code: string;
    name: string;
  };
  items: ActivityReportItemResponse[];
  submitted_at: string | null;
  reviewed_at: string | null;
  review_notes: string | null;
  created_at: string;
  updated_at: string;
};

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

// =========================================================
// SERVICE
// =========================================================

export const activityReportService = {
  // -------------------------------------------------------
  // MEMBUAT LAPORAN
  // -------------------------------------------------------

  async createReport(
    payload: CreateActivityReportPayload,
  ): Promise<ActivityReportDetail> {
    const response = await api.post<ApiResponse<ActivityReportDetail>>(
      "/activity-reports",
      payload,
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  },

  // -------------------------------------------------------
  // MENGAMBIL DETAIL LAPORAN
  // -------------------------------------------------------

  async getReport(uuid: string): Promise<ActivityReportDetail> {
    const response = await api.get<ApiResponse<ActivityReportDetail>>(
      `/activity-reports/${uuid}`,
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  },

  // -------------------------------------------------------
  // MENAMBAHKAN ITEM KEGIATAN
  // -------------------------------------------------------

  async addItem(
    uuid: string,
    payload: ActivityReportItemPayload,
  ): Promise<ActivityReportItemResponse> {
    const response = await api.post<ApiResponse<ActivityReportItemResponse>>(
      `/activity-reports/${uuid}/items`,
      payload,
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  },

  // -------------------------------------------------------
  // MEMPERBARUI ITEM KEGIATAN
  // -------------------------------------------------------

  async updateItem(
    uuid: string,
    itemId: number,
    payload: ActivityReportItemPayload,
  ): Promise<ActivityReportItemResponse> {
    const response = await api.put<ApiResponse<ActivityReportItemResponse>>(
      `/activity-reports/${uuid}/items/${itemId}`,
      payload,
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  },

  // -------------------------------------------------------
  // MENGHAPUS ITEM KEGIATAN
  // -------------------------------------------------------

  async deleteItem(uuid: string, itemId: number): Promise<void> {
    const response = await api.delete(
      `/activity-reports/${uuid}/items/${itemId}`,
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }
  },

  // -------------------------------------------------------
  // MENGHAPUS FOTO DOKUMENTASI
  // -------------------------------------------------------

  async deletePhoto(
    uuid: string,
    itemId: number,
    photoId: number,
  ): Promise<void> {
    const response = await api.delete(
      `/activity-reports/${uuid}/items/${itemId}/photos/${photoId}`,
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }
  },

  // -------------------------------------------------------
  // UPLOAD FOTO DAN KOORDINAT GPS
  // -------------------------------------------------------

  async uploadPhotos(
    uuid: string,
    itemId: number,
    photos: ExecutionPhoto[],
  ): Promise<ActivityReportPhotoResponse[]> {
    if (photos.length === 0) {
      return [];
    }

    const formData = new FormData();

    photos.forEach((photo, index) => {
      if (!photo.uri) {
        throw new Error(`Foto nomor ${index + 1} tidak memiliki lokasi file.`);
      }

      if (
        typeof photo.latitude !== "number" ||
        typeof photo.longitude !== "number"
      ) {
        throw new Error(
          `Koordinat GPS foto nomor ${index + 1} belum tersedia.`,
        );
      }

      if (
        photo.latitude < -90 ||
        photo.latitude > 90 ||
        photo.longitude < -180 ||
        photo.longitude > 180
      ) {
        throw new Error(`Koordinat GPS foto nomor ${index + 1} tidak valid.`);
      }

      const fileName =
        photo.fileName?.trim() || `dokumentasi_${Date.now()}_${index + 1}.jpg`;

      const mimeType = photo.mimeType?.trim() || "image/jpeg";

      const file = {
        uri: photo.uri,
        name: fileName,
        type: mimeType,
      } as any;

      formData.append(`photos[${index}][file]`, file);
      formData.append(`photos[${index}][latitude]`, String(photo.latitude));
      formData.append(`photos[${index}][longitude]`, String(photo.longitude));
      formData.append(`photos[${index}][taken_at]`, new Date().toISOString());
    });

    try {
      const response = await api.post<
        ApiResponse<ActivityReportPhotoResponse[]>
      >(`/activity-reports/${uuid}/items/${itemId}/photos`, formData, {
        timeout: 120000,
        headers: {
          Accept: "application/json",
        },
        transformRequest: [(data) => data],
      });

      if (!response.data.success) {
        throw new Error(response.data.message || "Foto gagal diunggah.");
      }

      return response.data.data ?? [];
    } catch (error: any) {
      const validationErrors = error?.response?.data?.errors;

      if (validationErrors) {
        const messages = Object.entries(validationErrors)
          .map(([field, messages]) => {
            const messageText = Array.isArray(messages)
              ? messages.join(", ")
              : String(messages);

            return `${field}: ${messageText}`;
          })
          .join("\n");

        throw new Error(messages);
      }

      throw new Error(
        error?.response?.data?.message ??
          error?.message ??
          "Terjadi kesalahan saat mengunggah foto kegiatan.",
      );
    }
  },

  // -------------------------------------------------------
  // MENGIRIM LAPORAN
  // -------------------------------------------------------

  async submitReport(uuid: string) {
    const response = await api.post(`/activity-reports/${uuid}/submit`);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  },
};
