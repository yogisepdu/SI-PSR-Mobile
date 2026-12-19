export type Activity = {
  id: number;
  code: string;
  name: string;
  description: string | null;
  sort_order: number;
};

export type WorkCategory = {
  id: number;
  code: string;
  name: string;
  description: string | null;
  sort_order: number;
  activities: Activity[];
};

export type ActivityStage = {
  id: number;
  stage_number: number;
  code: string;
  name: string;
  description: string | null;
  sort_order: number;
  work_categories: WorkCategory[];
};

export type ActivityStageResponse = {
  success: boolean;
  message: string;
  data: ActivityStage[];
};
