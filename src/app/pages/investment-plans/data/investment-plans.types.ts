export type PlanId = string;
export type InstallmentFrequency = 'Monthly' | 'Daily';

export interface TenureOption {
  months: number;
  /** Daily interest rate (% per day), typically 0.45–0.60. */
  rate: number;
}

export interface HistoricalPerformance {
  avgReturn: number;
  onTimeRate: number;
  loansFunded: number;
  quarterly: { label: string; value: number }[];
}

export interface InvestmentPlan {
  id: PlanId;
  name: string;
  tagline: string;
  icon: string;
  amounts: number[];
  tenures: TenureOption[];
  frequency: InstallmentFrequency;
  installmentsPerMonth: number;
  performance: HistoricalPerformance;
  active?: boolean;
  sortOrder?: number;
}
