export type ReturnFrequency = 'Daily' | 'Monthly';
export type ReturnStatus = 'Credited' | 'Pending' | 'Failed';

export interface InvestmentReturn {
  id: string;
  investorId?: string;
  sourceType?: 'plan' | 'loan';
  planId?: string | null;
  planName: string;
  loanId?: string;
  /** ISO date (yyyy-MM-dd). */
  date: string;
  frequency: ReturnFrequency;
  principal: number;
  interest: number;
  total?: number;
  status: ReturnStatus;
}
