export type ReturnFrequency = 'Daily' | 'Monthly';
export type ReturnStatus = 'Credited' | 'Pending' | 'Failed';

export interface PlanReturn {
  id: string;
  investorId?: string;
  sourceType?: 'plan';
  planId?: string | null;
  planName: string;
  /** ISO date (yyyy-MM-dd). */
  date: string;
  frequency: ReturnFrequency;
  principal: number;
  interest: number;
  total?: number;
  status: ReturnStatus;
}
