import { CommonModule } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { Portfolio, PortfolioLoanStatus } from '../../data/portfolio.mock';

type TagSeverity = 'success' | 'warn' | 'info' | 'secondary' | 'danger';

interface SummaryCard {
  label: string;
  value: number;
  icon: string;
  tone: 'indigo' | 'green' | 'amber' | 'slate';
}

/** Shared layout used by both the Manual and Lump Sum portfolios. */
@Component({
  selector: 'app-portfolio-panel',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, TabsModule, TagModule],
  templateUrl: './portfolio-panel.html',
  styleUrl: './portfolio-panel.scss'
})
export class PortfolioPanel {
  portfolio = input.required<Portfolio>();

  section = signal<'active' | 'closed'>('active');
  showAll = signal(false);

  readonly latestCount = 3;

  summaryCards = computed<SummaryCard[]>(() => {
    const s = this.portfolio().summary;
    return [
      { label: 'Principal Lent', value: s.principalLent, icon: 'pi pi-wallet', tone: 'indigo' },
      { label: 'Total Received', value: s.totalReceived, icon: 'pi pi-download', tone: 'green' },
      { label: 'Principal Outstanding', value: s.principalOutstanding, icon: 'pi pi-clock', tone: 'amber' },
      { label: 'Platform Fees Deducted', value: s.platformFeesDeducted, icon: 'pi pi-percentage', tone: 'slate' },
      { label: 'Total Interest Earned', value: s.totalInterestEarned, icon: 'pi pi-chart-line', tone: 'green' },
      { label: 'Principal Repaid', value: s.principalRepaid, icon: 'pi pi-check-circle', tone: 'indigo' },
      { label: 'Interest Received', value: s.interestReceived, icon: 'pi pi-money-bill', tone: 'green' }
    ];
  });

  /** Ongoing, performing loans only: excludes closed/completed loans and NPAs. */
  activeLoans = computed(() =>
    this.portfolio()
      .loans.filter((l) => l.status === 'On Track' || l.status === 'Due Soon')
      .sort((a, b) => b.startDate.localeCompare(a.startDate))
  );

  visibleActiveLoans = computed(() =>
    this.showAll() ? this.activeLoans() : this.activeLoans().slice(0, this.latestCount)
  );

  closedLoans = computed(() =>
    this.portfolio()
      .loans.filter((l) => l.status === 'Completed' || l.status === 'Closed')
      .sort((a, b) => (b.closureDate ?? '').localeCompare(a.closureDate ?? ''))
  );

  severity(status: PortfolioLoanStatus): TagSeverity {
    switch (status) {
      case 'On Track':
        return 'success';
      case 'Due Soon':
        return 'warn';
      case 'Completed':
        return 'info';
      case 'NPA':
        return 'danger';
      default:
        return 'secondary';
    }
  }
}
