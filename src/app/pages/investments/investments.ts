import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { DetailPageHeader } from '../dashboard/components/detail-page-header/detail-page-header';
import { AppLoader } from '../../shared/components/app-loader/app-loader';
import { Investment, InvestmentStatus } from './data/investments.types';
import { InvestmentsService } from './investments.service';

interface InvestmentTab {
  value: string;
  label: string;
  description: string;
  status: InvestmentStatus;
  emptyMessage: string;
  dateLabel: string;
  severity: 'success' | 'warn' | 'info' | 'danger';
}

@Component({
  selector: 'app-investments',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, TabsModule, TagModule, DetailPageHeader, AppLoader],
  templateUrl: './investments.html',
  styleUrl: './investments.scss'
})
export class Investments implements OnInit {
  title = 'Investments';
  subtitle = 'Track all the loans you have funded, by status.';

  investments: Investment[] = [];
  activeTab = 'active';
  loading = false;

  /** Tab order: Active | Pending Approval | Finished | Cancelled */
  tabs: InvestmentTab[] = [
    {
      value: 'active',
      label: 'Active',
      description: 'Currently approved and ongoing investments.',
      status: 'Active',
      emptyMessage: 'You have no active investments.',
      dateLabel: 'Next Repayment',
      severity: 'success'
    },
    {
      value: 'pending',
      label: 'Pending Approval',
      description: 'Investments waiting for review or approval.',
      status: 'Pending Approval',
      emptyMessage: 'No investments are waiting for approval.',
      dateLabel: 'Review Date',
      severity: 'warn'
    },
    {
      value: 'finished',
      label: 'Finished',
      description: 'Successfully completed investments.',
      status: 'Finished',
      emptyMessage: 'You have no finished investments yet.',
      dateLabel: 'Completed On',
      severity: 'info'
    },
    {
      value: 'cancelled',
      label: 'Cancelled',
      description: 'Investments cancelled or withdrawn.',
      status: 'Cancelled',
      emptyMessage: 'You have no cancelled investments.',
      dateLabel: 'Cancelled On',
      severity: 'danger'
    }
  ];

  constructor(
    private investmentsService: InvestmentsService,
    private router: Router
  ) {}

  navigateToReturns(): void {
    void this.router.navigate(['/app/page/returns']);
  }

  ngOnInit(): void {
    const email = this.getLoggedInEmail();
    if (!email) {
      return;
    }

    this.loading = true;
    this.investmentsService.getInvestments(email).subscribe({
      next: (res) => {
        this.investments = Array.isArray(res?.data) ? res.data : [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load investments:', err);
        this.investments = [];
        this.loading = false;
      }
    });
  }

  investmentsFor(status: InvestmentStatus): Investment[] {
    return this.investments.filter((item) => item.status === status);
  }

  totalFor(status: InvestmentStatus): number {
    return this.investmentsFor(status).reduce((sum, item) => sum + item.amount, 0);
  }

  progress(item: Investment): number {
    const expected = item.amount * (1 + (item.interestRate / 100) * (item.tenureMonths / 12));
    return expected > 0 ? Math.min(100, Math.round((item.repaidAmount / expected) * 100)) : 0;
  }

  private getLoggedInEmail(): string {
    try {
      const raw = localStorage.getItem('user');
      if (!raw) {
        return '';
      }
      const parsed = JSON.parse(raw);
      const user = parsed?.data?.user ?? parsed?.user ?? parsed;
      return user?.email ?? '';
    } catch {
      return '';
    }
  }
}
