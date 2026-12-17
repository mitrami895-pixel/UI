import { BorrowerLoanListing } from './loan-marketplace.types';

export type LoanType = 'Personal Loan' | 'Business Loan';

export interface FeeItem {
  name: string;
  value: string;
  conditions: string;
  chargedTo: 'Borrower' | 'Investor';
}

export interface BorrowerLoanDetail extends BorrowerLoanListing {
  verified: boolean;
  loanType: LoanType;
  loanPurpose: string;
  approvalDate: string;
  repaymentStatus: string;
  registrationDate: string;
  location: string;
  ageRange: string;
  profileVerification: string;
  identityVerification: string;
  contactVerification: string;
  business?: {
    businessName: string;
    businessCategory: string;
    registrationStatus: string;
    yearsInOperation: number;
    businessLocation: string;
    annualRevenueRange: string;
    verificationStatus: string;
    description: string;
  } | null;
  employment?: {
    employmentType: string;
    employerName: string;
    employmentDuration: string;
    monthlyIncomeRange: string;
    incomeVerification: string;
    professionalCategory: string;
  } | null;
  bureauScore: number;
  bureauClassification: string;
  appScoreClassification: string;
  riskAssessmentDate: string;
  repaymentHistorySummary: string;
  creditAssessmentSummary: string;
  businessVerificationStatus: string;
  interestCalculationMethod: string;
  principalRepaymentTerms: string;
  fees: FeeItem[];
  agreementStatus: string;
  agreementVersion: string;
  agreementDate: string;
  agreementAvailability: string;
  repaymentScheduleSummary: string;
  illustrativeInvestment: number;
}
