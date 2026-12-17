import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { BorrowerDashboard } from '../../service/borrower-dashboard';
import { DEMO } from '../../data/investment-dashboard.mock';

@Component({
  selector: 'app-account-balance-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule],
  templateUrl: './account-balance-header.html',
  styleUrl: './account-balance-header.scss'
})
export class AccountBalanceHeader implements OnInit {
  private data = DEMO;

  /** Real wallet balance from DB (`investors.balance`). */
  availableBalance = 0;
  currentlyLent = this.data.currentlyLent;
  interestEarned = this.data.interestEarned;
  /** Real count from DB (`investments-history` where status === Active). */
  activeLoansCount = 0;
  closedLoansCount = this.data.closedLoansCount;
  totalDeposits = this.data.totalDeposits;
  totalWithdrawals = this.data.totalWithdrawals;
  totalReferralEarnings = this.data.totalReferralEarnings;
  welcomeBonus = this.data.welcomeBonus;
  userName = '';

  constructor(private borrowerDashboard: BorrowerDashboard) {}

  get displayUserName(): string {
    return this.userName || 'Max';
  }

  ngOnInit(): void {
    const user = this.getLoggedInUser();
    this.userName = this.displayName(user);
    const email = user?.email ?? '';
    if (!email) {
      return;
    }

    this.borrowerDashboard.getDashboard(email).subscribe({
      next: (res) => {
        const dashboard = res?.dashboardData || res;
        this.availableBalance = Number(dashboard?.balance ?? 0);
        localStorage.setItem('balance', String(this.availableBalance));
      },
      error: (err) => console.error('Failed to load available balance:', err)
    });

    this.borrowerDashboard.getMyInvestmentCounts(email).subscribe({
      next: (res) => {
        this.activeLoansCount = Number(res?.data?.activeLoansCount ?? 0);
      },
      error: (err) => console.error('Failed to load active investments count:', err)
    });
  }

  private getLoggedInUser(): any {
    try {
      const raw = localStorage.getItem('user');
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw);
      return parsed?.data?.user ?? parsed?.user ?? parsed;
    } catch {
      return null;
    }
  }

  private displayName(user: any): string {
    const raw = String(user?.name || user?.username || '').trim();
    if (!raw || raw.includes('@')) {
      return '';
    }
    const first = raw.split(/\s+/)[0];
    return first.charAt(0).toUpperCase() + first.slice(1);
  }
}
