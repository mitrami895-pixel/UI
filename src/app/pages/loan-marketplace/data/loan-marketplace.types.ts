export type RiskCategory = 'A' | 'B' | 'C' | 'D';
export type LoanStatus = 'Available' | 'Partially Funded' | 'Almost Full';
export type RepaymentFrequency = 'Daily' | 'Weekly' | 'Bi-weekly' | 'Monthly';

export interface BorrowerLoanListing {
  id: string;
  borrowerId: string;
  username: string;
  avatarInitials: string;
  appScore: number;
  riskCategory: RiskCategory;
  approvedLoanAmount: number;
  requestedLoanAmount: number;
  /** Amount already committed by other investors. */
  fundedAmount: number;
  /** Remaining amount the investor can still fund. */
  availableFunding: number;
  annualInterestRate: number;
  loanTenureMonths: number;
  repaymentFrequency: RepaymentFrequency;
  loanStatus: LoanStatus;
}
