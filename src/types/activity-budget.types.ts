export type FarmerGroupBudget = {
  id: number;
  name: string;
};

export type BudgetActivityStage = {
  id: number;
  stage_number: number;
  code: string;
  name: string;
};

export type ActivityBudget = {
  id: number;
  area_snapshot: number;
  notes: string | null;
};

export type ActivityBudgetItem = {
  activity_budget_item_id: number;
  activity_id: number;
  activity_code: string;
  activity_name: string;
  unit: string;

  initial_volume: number;
  approved_volume: number;
  submitted_volume: number;
  remaining_volume: number;
  progress_percentage: number;

  unit_price: number;
  initial_amount: number;
  approved_amount: number;
  remaining_amount: number;
};

export type ActivityBudgetData = {
  farmer_group: FarmerGroupBudget;
  activity_stage: BudgetActivityStage;
  budget: ActivityBudget;
  items: ActivityBudgetItem[];
};

export type ActivityBudgetResponse = {
  success: boolean;
  message: string;
  data: ActivityBudgetData;
};
