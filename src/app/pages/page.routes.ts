import { Routes } from '@angular/router';
import { PrivacyPolicy } from './privacy-policy/privacy-policy';
import { LoanMarketplace } from './loan-marketplace/loan-marketplace';
import { LoanDetail } from './loan-marketplace/loan-detail/loan-detail';
import { Investments } from './investments/investments';
import { InvestmentPlans } from './investment-plans/investment-plans';
import { PlanHistory } from './investment-plans/plan-history/plan-history';
import { PlanReturns } from './investment-plans/plan-returns/plan-returns';
import { PortfolioPage } from './portfolio/portfolio';
import { InvestmentReturns } from './investment-returns/investment-returns';
import { ReferralRewards } from './referral-rewards/referral-rewards';
import { HelpCenter } from './help-center/help-center';

export default [
    { path: 'help-center', data: { breadcrumb: 'Help Center' }, component: HelpCenter },
    { path: 'privacy-policy', data: { breadcrumb: 'Privacy Policy' }, component: PrivacyPolicy },

    { path: 'marketplace', data: { breadcrumb: 'Marketplace' }, component: LoanMarketplace },
    { path: 'loan-marketplace', redirectTo: 'marketplace', pathMatch: 'full' },
    { path: 'loan', redirectTo: 'marketplace', pathMatch: 'full' },
    { path: 'loan-details/:loanId', data: { breadcrumb: 'Borrower Loan Details' }, component: LoanDetail },

    { path: 'investments', data: { breadcrumb: 'Investments' }, component: Investments },
    { path: 'my-investments', redirectTo: 'investments', pathMatch: 'full' },
    { path: 'my-loans', redirectTo: 'investments', pathMatch: 'full' },

    { path: 'returns', data: { breadcrumb: 'Returns' }, component: InvestmentReturns },
    { path: 'investment-returns', redirectTo: 'returns', pathMatch: 'full' },
    { path: 'loan-transactions', redirectTo: 'returns', pathMatch: 'full' },

    { path: 'portfolio', data: { breadcrumb: 'Portfolio' }, component: PortfolioPage },
    { path: 'my-portfolio', redirectTo: 'portfolio', pathMatch: 'full' },

    { path: 'plans', data: { breadcrumb: 'Plans' }, component: InvestmentPlans },
    { path: 'investment-plans', redirectTo: 'plans', pathMatch: 'full' },
    { path: 'lump-sum-investment', redirectTo: 'plans', pathMatch: 'full' },

    { path: 'plan-history', data: { breadcrumb: 'Plan History' }, component: PlanHistory },
    { path: 'investment-plan-history', redirectTo: 'plan-history', pathMatch: 'full' },

    { path: 'plan-returns', data: { breadcrumb: 'Plan Returns' }, component: PlanReturns },

    { path: 'referral-rewards', data: { breadcrumb: 'Referral & Rewards' }, component: ReferralRewards },
    { path: '**', redirectTo: '/notfound' }
] as Routes;
