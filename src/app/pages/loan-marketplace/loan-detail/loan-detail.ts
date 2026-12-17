import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { BorrowerLoanDetail } from '../data/loan-detail.types';
import { RiskCategory } from '../data/loan-marketplace.types';
import { LoanMarketplaceService } from '../loan-marketplace.service';

@Component({
  selector: 'app-loan-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, AvatarModule, ButtonModule, TagModule],
  templateUrl: './loan-detail.html',
  styleUrl: './loan-detail.scss'
})
export class LoanDetail implements OnInit {
  loan: BorrowerLoanDetail | null = null;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private marketplaceService: LoanMarketplaceService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const loanId = params.get('loanId') || '';
      if (!loanId) {
        this.loan = null;
        this.notFound = true;
        return;
      }

      this.marketplaceService.getLoanDetail(loanId).subscribe({
        next: (loan) => {
          this.loan = loan;
          this.notFound = !loan;
        },
        error: () => {
          this.loan = null;
          this.notFound = true;
        }
      });
    });
  }

  backToMarketplace(): void {
    this.router.navigate(['/app/page/marketplace']);
  }

  fundedPercent(loan: BorrowerLoanDetail): number {
    if (!loan.approvedLoanAmount) return 0;
    return Math.max(
      0,
      Math.min(100, Math.round((loan.fundedAmount / loan.approvedLoanAmount) * 100))
    );
  }

  estimatedInterest(loan: BorrowerLoanDetail): number {
    const days = loan.loanTenureMonths * 30;
    return Math.round(loan.illustrativeInvestment * (loan.annualInterestRate / 100) * days);
  }

  estimatedTotal(loan: BorrowerLoanDetail): number {
    return loan.illustrativeInvestment + this.estimatedInterest(loan);
  }

  tenureLabel(loan: BorrowerLoanDetail): string {
    const m = loan.loanTenureMonths;
    return m === 1 ? '1 month' : `${m} months`;
  }

  riskSeverity(risk: RiskCategory): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    if (risk === 'A') return 'success';
    if (risk === 'B') return 'info';
    if (risk === 'C') return 'warn';
    return 'danger';
  }

  statusSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    if (status === 'Available') return 'success';
    if (status === 'Partially Funded') return 'info';
    if (status === 'Almost Full') return 'warn';
    return 'secondary';
  }

  verificationSeverity(value: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    if (value === 'Verified') return 'success';
    if (value === 'Partially Verified' || value === 'In Review' || value === 'Pending Documents') return 'warn';
    if (value === 'Not Applicable') return 'secondary';
    return 'info';
  }

  scoreRingStyle(score: number, max: number): Record<string, string> {
    const pct = Math.max(0, Math.min(100, (score / max) * 100));
    const color = score / max >= 0.85 ? '#059669' : score / max >= 0.7 ? '#4f46e5' : score / max >= 0.6 ? '#d97706' : '#e11d48';
    return {
      background: `conic-gradient(${color} ${pct}%, rgba(199, 210, 254, 0.55) ${pct}% 100%)`
    };
  }
}
