import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { DEMO } from '../../data/investment-dashboard.mock';

@Component({
  selector: 'app-referral-overview',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule],
  templateUrl: './referral-overview.html',
  styleUrl: './referral-overview.scss'
})
export class ReferralOverview {
  data = DEMO;

  get totalReferralUsers(): number {
    return this.data.totalReferralUsers ?? 0;
  }

  get pendingReferralUsers(): number {
    return (this.data.referralUsers ?? []).filter((user: any) => user.status === 'Pending').length;
  }

  get activeLenderCount(): number {
    return (this.data.referralUsers ?? []).filter(
      (user: any) => user.status === 'Active' && Number(user.theirPayIn) > 0
    ).length;
  }

  get activeLendersPayInTotal(): number {
    return (this.data.referralUsers ?? [])
      .filter((user: any) => user.status === 'Active' && Number(user.theirPayIn) > 0)
      .reduce((sum: number, user: any) => sum + Number(user.theirPayIn || 0), 0);
  }

  get activeLendersIncomeTotal(): number {
    return (this.data.referralUsers ?? [])
      .filter((user: any) => user.status === 'Active' && Number(user.theirPayIn) > 0)
      .reduce((sum: number, user: any) => sum + Number(user.referralIncome || 0), 0);
  }

  get todayReferralIncome(): number {
    return Number(this.data.todayReferralIncome || 0);
  }
}
