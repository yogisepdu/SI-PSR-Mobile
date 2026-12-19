export type AssignmentLand = {
  id: number;
  field_number: string;
  address: string | null;
  area: number | string;
  coordinates?: {
    x: number | string | null;
    y: number | string | null;
    x_1: number | string | null;
    y_1: number | string | null;
  } | null;
};

export type AssignmentFarmerGroup = {
  id: number;
  name: string;
} | null;

export type AssignmentFarmer = {
  id: number;
  name: string;
  nik: string | null;
  address: string | null;
};

export type AssignmentLandSummary = {
  total_lands: number;
  total_area: number | string;
  area_unit: string;
};

export type Assignment = {
  id: number;
  assigned_at: string;

  farmer: AssignmentFarmer;

  farmer_group: AssignmentFarmerGroup;

  land_summary: AssignmentLandSummary;

  lands: AssignmentLand[];
};

export type AssignmentListResponse = {
  success: boolean;
  message: string;
  data: Assignment[];
  pagination?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};
