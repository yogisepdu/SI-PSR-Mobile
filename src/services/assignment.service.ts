import api from "./api";

import type {
  Assignment,
  AssignmentFarmer,
  AssignmentFarmerGroup,
  AssignmentLand,
  AssignmentLandSummary,
  AssignmentListResponse,
} from "../types/assignment.types";

type RawAssignment = {
  id: number;
  assigned_at: string;

  farmer?: {
    id: number;
    name: string;
    nik?: string | null;
    address?: string | null;

    farmer_group?: AssignmentFarmerGroup;
    land_summary?: AssignmentLandSummary;
    lands?: AssignmentLand[];
  };

  // Mendukung struktur lama apabila backend
  // mengirimkan data di luar objek farmer.
  farmer_group?: AssignmentFarmerGroup;
  land_summary?: AssignmentLandSummary;
  lands?: AssignmentLand[];
};

const normalizeAssignment = (item: RawAssignment): Assignment => {
  const farmer: AssignmentFarmer = {
    id: item.farmer?.id ?? 0,
    name: item.farmer?.name ?? "-",
    nik: item.farmer?.nik ?? null,
    address: item.farmer?.address ?? null,
  };

  const farmerGroup: AssignmentFarmerGroup =
    item.farmer?.farmer_group ?? item.farmer_group ?? null;

  const lands: AssignmentLand[] = Array.isArray(
    item.farmer?.lands ?? item.lands,
  )
    ? (item.farmer?.lands ?? item.lands ?? [])
    : [];

  const landSummary: AssignmentLandSummary = item.farmer?.land_summary ??
    item.land_summary ?? {
      total_lands: lands.length,
      total_area: lands.reduce(
        (total, land) => total + Number(land.area || 0),
        0,
      ),
      area_unit: "Ha",
    };

  return {
    id: item.id,
    assigned_at: item.assigned_at,

    farmer,

    farmer_group: farmerGroup,

    land_summary: {
      total_lands: Number(landSummary.total_lands ?? lands.length),
      total_area: Number(landSummary.total_area ?? 0),
      area_unit: landSummary.area_unit || "Ha",
    },

    lands,
  };
};

export const assignmentService = {
  async getAssignments(params?: {
    search?: string;
    page?: number;
    per_page?: number;
  }): Promise<AssignmentListResponse> {
    const response = await api.get("/assignments", {
      params: {
        page: params?.page ?? 1,
        per_page: params?.per_page ?? 50,
        ...(params?.search ? { search: params.search } : {}),
      },
    });

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Gagal mengambil data penugasan.",
      );
    }

    const assignments: Assignment[] = Array.isArray(response.data.data)
      ? response.data.data.map(normalizeAssignment)
      : [];

    return {
      ...response.data,
      data: assignments,
    };
  },

  async getAssignment(id: number): Promise<Assignment> {
    const response = await api.get(`/assignments/${id}`);

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Gagal mengambil detail penugasan.",
      );
    }

    // Mendukung respons detail dengan struktur:
    // { success, message, data: {...} }
    const rawAssignment: RawAssignment = response.data.data;

    if (!rawAssignment) {
      throw new Error("Data detail penugasan tidak ditemukan.");
    }

    return normalizeAssignment(rawAssignment);
  },
};
