export type DashboardAssignment = {
  id: number;

  farmer?: {
    id: number;
    name: string;
  } | null;

  lands?: {
    id: number;
    field_number: string;
    area: number | string;
  }[];
};

export type DashboardReport = {
  uuid: string;
  status: "draft" | "submitted" | "approved" | "rejected";
  report_date: string;
};

export type DashboardData = {
  farmerCount: number;
  landCount: number;
  pendingReviewCount: number;
  approvedCount: number;
};
