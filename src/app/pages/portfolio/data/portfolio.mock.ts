/** Static mock data for the Portfolio page (Manual and Lump Sum are kept separate). */

export type PortfolioType = 'manual' | 'lumpsum';
export type PortfolioLoanStatus = 'On Track' | 'Due Soon' | 'Completed' | 'Closed' | 'NPA';

export interface PortfolioSummary {
  principalLent: number;
  totalReceived: number;
  principalOutstanding: number;
  platformFeesDeducted: number;
  totalInterestEarned: number;
  principalRepaid: number;
  interestReceived: number;
}

export interface PortfolioLoan {
  id: string;
  borrowerName: string;
  borrowerId: string;
  loanAmount: number;
  interestRate: number;
  principalOutstanding: number;
  /** ISO date; null when the loan is closed. */
  nextPaymentDate: string | null;
  /** ISO date the loan was funded (used to find the latest loans). */
  startDate: string;
  status: PortfolioLoanStatus;
  /** Closed-loan fields. */
  totalReceived?: number;
  interestEarned?: number;
  closureDate?: string;
}

export interface Portfolio {
  type: PortfolioType;
  summary: PortfolioSummary;
  loans: PortfolioLoan[];
}

export const MANUAL_PORTFOLIO: Portfolio = {
  type: 'manual',
  summary: {
    principalLent: 42000,
    totalReceived: 21850,
    principalOutstanding: 24300,
    platformFeesDeducted: 410,
    totalInterestEarned: 3680,
    principalRepaid: 17700,
    interestReceived: 4150
  },
  loans: [
    { id: 'LN-M101', borrowerName: 'Arun Kumar', borrowerId: 'BR-2041', loanAmount: 8000, interestRate: 14, principalOutstanding: 6200, nextPaymentDate: '2026-12-20', startDate: '2026-10-05', status: 'On Track' },
    { id: 'LN-M102', borrowerName: 'Priya Sharma', borrowerId: 'BR-2055', loanAmount: 6000, interestRate: 12.5, principalOutstanding: 4800, nextPaymentDate: '2026-12-10', startDate: '2026-09-18', status: 'Due Soon' },
    { id: 'LN-M103', borrowerName: 'Vikram Singh', borrowerId: 'BR-2078', loanAmount: 5000, interestRate: 16, principalOutstanding: 3100, nextPaymentDate: '2026-12-28', startDate: '2026-08-02', status: 'On Track' },
    { id: 'LN-M104', borrowerName: 'Meena Iyer', borrowerId: 'BR-2090', loanAmount: 7500, interestRate: 13, principalOutstanding: 5400, nextPaymentDate: '2027-01-05', startDate: '2026-06-21', status: 'On Track' },
    { id: 'LN-M105', borrowerName: 'Rahul Verma', borrowerId: 'BR-2102', loanAmount: 4500, interestRate: 15, principalOutstanding: 4800, nextPaymentDate: '2026-11-15', startDate: '2026-03-12', status: 'NPA' },
    { id: 'LN-M106', borrowerName: 'Sneha Reddy', borrowerId: 'BR-1988', loanAmount: 4000, interestRate: 11, principalOutstanding: 0, nextPaymentDate: null, startDate: '2025-06-01', status: 'Completed', totalReceived: 4440, interestEarned: 440, closureDate: '2026-06-01' },
    { id: 'LN-M107', borrowerName: 'Karthik Raja', borrowerId: 'BR-1950', loanAmount: 7500, interestRate: 12, principalOutstanding: 0, nextPaymentDate: null, startDate: '2024-09-15', status: 'Completed', totalReceived: 9300, interestEarned: 1800, closureDate: '2026-09-15' },
    { id: 'LN-M108', borrowerName: 'Divya Nair', borrowerId: 'BR-2011', loanAmount: 3000, interestRate: 17, principalOutstanding: 0, nextPaymentDate: null, startDate: '2025-02-10', status: 'Closed', totalReceived: 3350, interestEarned: 350, closureDate: '2026-02-10' }
  ]
};

export const LUMP_SUM_PORTFOLIO: Portfolio = {
  type: 'lumpsum',
  summary: {
    principalLent: 60000,
    totalReceived: 18200,
    principalOutstanding: 47500,
    platformFeesDeducted: 620,
    totalInterestEarned: 5210,
    principalRepaid: 12500,
    interestReceived: 5700
  },
  loans: [
    { id: 'LN-L201', borrowerName: 'Anita Desai', borrowerId: 'BR-2120', loanAmount: 15000, interestRate: 13.5, principalOutstanding: 13200, nextPaymentDate: '2026-12-18', startDate: '2026-11-01', status: 'On Track' },
    { id: 'LN-L202', borrowerName: 'Manoj Pillai', borrowerId: 'BR-2133', loanAmount: 12000, interestRate: 12, principalOutstanding: 10500, nextPaymentDate: '2026-12-09', startDate: '2026-10-14', status: 'Due Soon' },
    { id: 'LN-L203', borrowerName: 'Lakshmi Menon', borrowerId: 'BR-2147', loanAmount: 10000, interestRate: 14.5, principalOutstanding: 8200, nextPaymentDate: '2027-01-02', startDate: '2026-09-03', status: 'On Track' },
    { id: 'LN-L204', borrowerName: 'Farhan Ali', borrowerId: 'BR-2159', loanAmount: 9000, interestRate: 15, principalOutstanding: 7600, nextPaymentDate: '2026-12-30', startDate: '2026-07-19', status: 'On Track' },
    { id: 'LN-L205', borrowerName: 'Suresh Babu', borrowerId: 'BR-2033', loanAmount: 6000, interestRate: 16.5, principalOutstanding: 6000, nextPaymentDate: '2026-10-01', startDate: '2026-04-08', status: 'NPA' },
    { id: 'LN-L206', borrowerName: 'Geeta Rao', borrowerId: 'BR-1975', loanAmount: 8000, interestRate: 11.5, principalOutstanding: 0, nextPaymentDate: null, startDate: '2025-03-01', status: 'Completed', totalReceived: 8920, interestEarned: 920, closureDate: '2026-03-01' },
    { id: 'LN-L207', borrowerName: 'Imran Sheikh', borrowerId: 'BR-1991', loanAmount: 5000, interestRate: 13, principalOutstanding: 0, nextPaymentDate: null, startDate: '2025-08-20', status: 'Closed', totalReceived: 5280, interestEarned: 280, closureDate: '2026-08-20' }
  ]
};
