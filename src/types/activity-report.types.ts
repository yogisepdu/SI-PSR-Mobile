export type ActivityReportStatus =
  | "draft"
  | "submitted"
  | "approved"
  | "rejected";

export type ActivityReportFarmer = {
  id: number;
  name: string;
  farmer_group: {
    id: number;
    name: string;
  } | null;
};

export type ActivityReportLand = {
  id: number;
  field_number: string;
  area: number | string;
};

export type ActivityReportStage = {
  id: number;
  code: string;
  name: string;
};

export type ActivityReport = {
  id: number;
  uuid: string;
  assignment_id: number;
  status: ActivityReportStatus;
  report_date: string;
  notes: string | null;

  farmer: {
    id: number;
    name: string;
    farmer_group?: {
      id: number;
      name: string;
    };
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

  total_items: number;
  submitted_at: string | null;
  created_at: string;
};

export type ActivityReportListResponse = {
  success: boolean;
  message: string;
  data: ActivityReport[];
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
    from: number | null;
    to: number | null;
    has_more_pages: boolean;
  };
};

export type ActivityReportListParams = {
  status?: ActivityReportStatus;
  page?: number;
  per_page?: number;
};
