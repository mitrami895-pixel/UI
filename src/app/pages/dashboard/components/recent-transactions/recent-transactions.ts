import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { DEMO } from '../../data/investment-dashboard.mock';

@Component({
  selector: 'app-recent-transactions',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, TableModule, TagModule],
  templateUrl: './recent-transactions.html',
  styleUrl: './recent-transactions.scss'
})
export class RecentTransactions {
  /** Preview only — full list is on the transactions detail page. */
  transactions = DEMO.transactions.slice(0, 5);

  displayType(type: string): string {
    if (type === 'Investment Return') return 'Interest Received';
    return type;
  }

  statusSeverity(status: string): 'success' | 'warn' | 'danger' | 'secondary' | 'info' | 'contrast' {
    if (status === 'Completed') return 'success';
    if (status === 'Pending') return 'warn';
    return 'danger';
  }

  amountClass(type: string): string {
    return type === 'Pay-out' || type === 'Withdrawal' ? 'text-slate-700' : 'text-brand-700';
  }

  amountPrefix(type: string): string {
    return type === 'Pay-out' || type === 'Withdrawal' ? '-' : '+';
  }
}
