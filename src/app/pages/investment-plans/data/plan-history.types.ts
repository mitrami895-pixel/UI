export type PlanHistoryStatus = 'Active' | 'Pending Approval' | 'Finished' | 'Cancelled';

export interface PlanHistoryItem {
  id: string;
  investorId: string;
  planId: string;
  planName: string;
  amount: number;
  tenureMonths: number;
  interestRate: number;
  frequency: string;
  installmentsPerMonth?: number;
  estimatedInterest?: number;
  estimatedTotal?: number;
  status: PlanHistoryStatus;
  startDate: string;
  repaidAmount?: number;
}
