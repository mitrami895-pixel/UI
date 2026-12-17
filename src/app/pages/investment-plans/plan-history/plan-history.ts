import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { DetailPageHeader } from '../../dashboard/components/detail-page-header/detail-page-header';
import { AppLoader } from '../../../shared/components/app-loader/app-loader';
import { PlanHistoryItem, PlanHistoryStatus } from '../data/plan-history.types';
import { InvestmentPlansService } from '../investment-plans.service';

interface HistoryTab {
  value: string;
  label: string;
  description: string;
  status: PlanHistoryStatus;
  emptyMessage: string;
  severity: 'success' | 'warn' | 'info' | 'danger';
}

@Component({
  selector: 'app-plan-history',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, TabsModule, TagModule, DetailPageHeader, AppLoader],
  templateUrl: './plan-history.html',
  styleUrl: './plan-history.scss'
})
export class PlanHistory implements OnInit {
  title = 'Plan History';
  subtitle = 'Track investment plans you have joined, by status.';

  items: PlanHistoryItem[] = [];
  activeTab = 'pending';
  loading = false;

  tabs: HistoryTab[] = [
    {
      value: 'pending',
      label: 'Pending Approval',
      description: 'Plans waiting for platform admin approval.',
      status: 'Pending Approval',
      emptyMessage: 'No plans are waiting for approval.',
      severity: 'warn'
    },
    {
      value: 'active',
      label: 'Active',
      description: 'Approved and ongoing plan investments.',
      status: 'Active',
      emptyMessage: 'You have no active plan investments.',
      severity: 'success'
    },
    {
      value: 'finished',
      label: 'Finished',
      description: 'Completed plan investments.',
      status: 'Finished',
      emptyMessage: 'You have no finished plan investments yet.',
      severity: 'info'
    },
    {
      value: 'cancelled',
      label: 'Cancelled',
      description: 'Cancelled or withdrawn plan investments.',
      status: 'Cancelled',
      emptyMessage: 'You have no cancelled plan investments.',
      severity: 'danger'
    }
  ];

  constructor(private investmentPlansService: InvestmentPlansService) {}

  ngOnInit(): void {
    const email = this.getLoggedInEmail();
    if (!email) return;

    this.loading = true;
    this.investmentPlansService.getPlanHistory(email).subscribe({
      next: (data) => {
        this.items = data as PlanHistoryItem[];
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load plan history:', err);
        this.items = [];
        this.loading = false;
      }
    });
  }

  itemsFor(status: PlanHistoryStatus): PlanHistoryItem[] {
    return this.items.filter((item) => item.status === status);
  }

  totalFor(status: PlanHistoryStatus): number {
    return this.itemsFor(status).reduce((sum, item) => sum + Number(item.amount || 0), 0);
  }

  private getLoggedInEmail(): string {
    try {
      const raw = localStorage.getItem('user');
      if (!raw) return '';
      const parsed = JSON.parse(raw);
      const user = parsed?.data?.user ?? parsed?.user ?? parsed;
      return user?.email ?? '';
    } catch {
      return '';
    }
  }
}
