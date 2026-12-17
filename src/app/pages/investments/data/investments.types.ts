export type InvestmentStatus = 'Active' | 'Pending Approval' | 'Finished' | 'Cancelled';

export interface Investment {
  id: string;
  borrowerName: string;
  borrowerId: string;
  amount: number;
  interestRate: number;
  tenureMonths: number;
  /** Date the investment was funded (ISO). */
  startDate: string;
  /** Next repayment (Active), completion date (Finished) or cancellation date (Cancelled). */
  keyDate: string | null;
  repaidAmount: number;
  status: InvestmentStatus;
}
