import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { SelectButtonModule } from 'primeng/selectbutton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { DetailPageHeader } from '../dashboard/components/detail-page-header/detail-page-header';
import { AppLoader } from '../../shared/components/app-loader/app-loader';
import {
  InvestmentReturn,
  ReturnFrequency,
  ReturnStatus
} from './data/investment-returns.types';
import { InvestmentReturnsService } from './investment-returns.service';

type PeriodFilter = 'All' | 'Daily' | 'Monthly' | 'Custom';
type TagSeverity = 'success' | 'warn' | 'danger' | 'secondary' | 'info';

@Component({
  selector: 'app-investment-returns',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    SelectButtonModule,
    TableModule,
    TagModule,
    DetailPageHeader,
    AppLoader
  ],
  providers: [CurrencyPipe, DatePipe],
  templateUrl: './investment-returns.html',
  styleUrl: './investment-returns.scss'
})
export class InvestmentReturns implements OnInit {
  private currency = inject(CurrencyPipe);
  private datePipe = inject(DatePipe);
  private returnsService = inject(InvestmentReturnsService);

  title = 'Returns';
  subtitle = 'Track daily and monthly payouts — principal returned and interest earned.';

  readonly today = this.toIso(new Date());

  periodOptions = [
    { label: 'All', value: 'All' },
    { label: 'Daily', value: 'Daily' },
    { label: 'Monthly', value: 'Monthly' },
    { label: 'Custom Date', value: 'Custom' }
  ];

  statusOptions = [
    { label: 'All Statuses', value: 'All' },
    { label: 'Credited', value: 'Credited' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Failed', value: 'Failed' }
  ];

  frequencyOptions = [
    { label: 'All Frequencies', value: 'All' },
    { label: 'Daily', value: 'Daily' },
    { label: 'Monthly', value: 'Monthly' }
  ];

  downloadOptions = [
    { label: 'PDF', value: 'pdf', icon: 'pi pi-file-pdf' },
    { label: 'Excel', value: 'excel', icon: 'pi pi-file-excel' }
  ];

  returns = signal<InvestmentReturn[]>([]);
  loading = signal(false);
  period = signal<PeriodFilter>('All');
  status = signal<ReturnStatus | 'All'>('All');
  frequency = signal<ReturnFrequency | 'All'>('All');
  fromDate = signal('');
  toDate = signal('');

  summary = computed(() => {
    const credited = this.returns().filter((r) => r.status === 'Credited');
    const principal = this.sumField(credited, 'principal');
    const interest = this.sumField(credited, 'interest');
    const todayRows = credited.filter((r) => r.date === this.today);
    const month = this.today.slice(0, 7);
    const monthRows = credited.filter((r) => r.date.startsWith(month));
    return {
      principal,
      interest,
      total: principal + interest,
      todayInterest: this.sumField(todayRows, 'interest'),
      todayTotal: this.sumField(todayRows, 'principal') + this.sumField(todayRows, 'interest'),
      monthInterest: this.sumField(monthRows, 'interest'),
      monthTotal: this.sumField(monthRows, 'principal') + this.sumField(monthRows, 'interest')
    };
  });

  filtered = computed(() => {
    const period = this.period();
    const status = this.status();
    const frequency = this.frequency();
    const from = this.fromDate();
    const to = this.toDate();
    const today = this.today;
    const month = today.slice(0, 7);

    return this.returns()
      .filter((r) => {
        if (status !== 'All' && r.status !== status) return false;
        if (frequency !== 'All' && r.frequency !== frequency) return false;
        if (period === 'Daily') return r.date === today && r.frequency === 'Daily';
        if (period === 'Monthly') return r.date.startsWith(month) && r.frequency === 'Monthly';
        if (period === 'Custom') {
          if (from && r.date < from) return false;
          if (to && r.date > to) return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  });

  filteredTotals = computed(() => {
    const rows = this.filtered();
    const principal = this.sumField(rows, 'principal');
    const interest = this.sumField(rows, 'interest');
    return { principal, interest, total: principal + interest, count: rows.length };
  });

  ngOnInit(): void {
    const email = this.getLoggedInEmail();
    if (!email) {
      this.returns.set([]);
      return;
    }

    this.loading.set(true);
    this.returnsService.getReturns(email).subscribe({
      next: (rows) => {
        this.returns.set(rows || []);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load investment returns:', err);
        this.returns.set([]);
        this.loading.set(false);
      }
    });
  }

  onPeriodChange(value: PeriodFilter): void {
    this.period.set(value);
    if (value !== 'Custom') {
      this.fromDate.set('');
      this.toDate.set('');
    }
  }

  clearFilters(): void {
    this.period.set('All');
    this.status.set('All');
    this.frequency.set('All');
    this.fromDate.set('');
    this.toDate.set('');
  }

  payout(r: InvestmentReturn): number {
    return Number(r.total ?? r.principal + r.interest);
  }

  severity(status: ReturnStatus): TagSeverity {
    switch (status) {
      case 'Credited':
        return 'success';
      case 'Pending':
        return 'warn';
      case 'Failed':
        return 'danger';
      default:
        return 'secondary';
    }
  }

  download(format: 'pdf' | 'excel'): void {
    const rows = this.filtered();
    if (format === 'excel') {
      this.downloadExcel(rows);
    } else {
      this.printPdf(rows);
    }
  }

  private getLoggedInEmail(): string {
    try {
      const parsed = JSON.parse(localStorage.getItem('user') || '{}');
      const user = parsed?.data?.user ?? parsed;
      return user?.email || '';
    } catch {
      return '';
    }
  }

  private downloadExcel(rows: InvestmentReturn[]): void {
    const html = `<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body>${this.statementTable(rows)}</body></html>`;
    const blob = new Blob(['\ufeff', html], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `investment-returns-${this.today}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  }

  private printPdf(rows: InvestmentReturn[]): void {
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Investment Returns</title>
      <style>
        body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}
        h1{font-size:20px;margin:0 0 4px} p{margin:0 0 16px;color:#64748b;font-size:13px}
        table{width:100%;border-collapse:collapse;font-size:13px}
        th,td{border:1px solid #cbd5e1;padding:6px 10px;text-align:left}
        th{background:#eef2ff}
      </style></head><body>
      <h1>Investment Returns Statement</h1>
      <p>Generated on ${this.datePipe.transform(this.today, 'dd MMM yyyy')}</p>
      ${this.statementTable(rows)}
      </body></html>`);
    win.document.close();
    win.focus();
    win.print();
  }

  private statementTable(rows: InvestmentReturn[]): string {
    const body = rows
      .map(
        (r) =>
          `<tr><td>${r.id}</td><td>${r.planName}</td><td>${this.datePipe.transform(r.date, 'dd MMM yyyy')}</td>` +
          `<td>${r.frequency}</td>` +
          `<td>${this.currency.transform(r.principal, 'USD', 'symbol', '1.2-2')}</td>` +
          `<td>${this.currency.transform(r.interest, 'USD', 'symbol', '1.2-2')}</td>` +
          `<td>${this.currency.transform(this.payout(r), 'USD', 'symbol', '1.2-2')}</td>` +
          `<td>${r.status}</td></tr>`
      )
      .join('');
    return `<table border="1"><thead><tr><th>Return ID</th><th>Plan</th><th>Date</th><th>Frequency</th><th>Principal</th><th>Interest</th><th>Total</th><th>Status</th></tr></thead><tbody>${body}</tbody></table>`;
  }

  private sumField(list: InvestmentReturn[], field: 'principal' | 'interest'): number {
    return list.reduce((total, r) => total + Number(r[field] || 0), 0);
  }

  private toIso(d: Date): string {
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  }
}
