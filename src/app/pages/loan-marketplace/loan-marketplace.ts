import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogModule } from 'primeng/dialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { DetailPageHeader } from '../dashboard/components/detail-page-header/detail-page-header';
import { BorrowerDashboard } from '../dashboard/service/borrower-dashboard';
import { AppLoader } from '../../shared/components/app-loader/app-loader';
import { BorrowerLoanListing, RiskCategory } from './data/loan-marketplace.types';
import { LoanMarketplaceService } from './loan-marketplace.service';

type SortOption = 'score-desc' | 'score-asc' | 'rate-asc' | 'rate-desc' | 'funding-desc' | 'funding-asc';
type AmountChoice = 50 | 100 | 300 | 'full' | 'custom';
type BulkStep = 'allocate' | 'summary' | 'confirm';

interface LoanAllocation {
  choice: AmountChoice;
  customAmount: number | null;
}

@Component({
  selector: 'app-loan-marketplace',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    AvatarModule,
    ButtonModule,
    CheckboxModule,
    DialogModule,
    IconFieldModule,
    InputIconModule,
    InputNumberModule,
    InputTextModule,
    PaginatorModule,
    SelectModule,
    TagModule,
    DetailPageHeader,
    AppLoader
  ],
  templateUrl: './loan-marketplace.html',
  styleUrl: './loan-marketplace.scss'
})
export class LoanMarketplace implements OnInit {
  title = 'Explore Loan Opportunities';
  subtitle = 'Browse verified borrower profiles and explore available lending opportunities.';

  loading = false;
  listings: BorrowerLoanListing[] = [];
  filteredListings: BorrowerLoanListing[] = [];
  pagedListings: BorrowerLoanListing[] = [];

  /** Loan IDs currently selected for bulk lending. */
  selectedLoanIds = new Set<string>();

  /** Per-loan investment amount choices. */
  allocations: Record<string, LoanAllocation> = {};

  /** Investor wallet balance from DB (`investors.balance`). */
  investorBalance = 0;

  readonly presetAmounts: Array<50 | 100 | 300> = [50, 100, 300];

  /** Suggested diversification target for the tip sticky. */
  readonly diversifyTarget = 20;

  tipDismissed = false;
  summaryDismissed = false;
  summaryExpanded = false;
  showSummaryInfo = false;
  reviewedDetails = false;

  showBulkDialog = false;
  bulkStep: BulkStep = 'allocate';
  confirmSuccess = false;
  investSubmitting = false;
  investError = '';
  submittedTotal = 0;
  submittedCount = 0;

  searchQuery = '';
  riskFilter: RiskCategory | 'All' = 'All';
  rateFilter: string = 'All';
  tenureFilter: string = 'All';
  sortBy: SortOption = 'score-desc';

  first = 0;
  rows = 10;
  rowsPerPageOptions = [10, 20, 50];

  riskOptions = [
    { label: 'All Risk Categories', value: 'All' },
    { label: 'Category A', value: 'A' },
    { label: 'Category B', value: 'B' },
    { label: 'Category C', value: 'C' },
    { label: 'Category D', value: 'D' }
  ];

  rateOptions = [
    { label: 'All Daily Rates', value: 'All' },
    { label: '0.25% – 0.28% / day', value: 'low' },
    { label: '0.29% – 0.32% / day', value: 'mid' },
    { label: '0.33% – 0.35% / day', value: 'high' }
  ];

  tenureOptions = [
    { label: 'All Tenures', value: 'All' },
    { label: '3 months', value: '3' },
    { label: '6 months', value: '6' },
    { label: '12 months', value: '12' },
    { label: '24 months', value: '24' }
  ];

  sortOptions = [
    { label: 'App Score (High → Low)', value: 'score-desc' },
    { label: 'App Score (Low → High)', value: 'score-asc' },
    { label: 'Interest Rate (Low → High)', value: 'rate-asc' },
    { label: 'Interest Rate (High → Low)', value: 'rate-desc' },
    { label: 'Available Funding (High → Low)', value: 'funding-desc' },
    { label: 'Available Funding (Low → High)', value: 'funding-asc' }
  ];

  constructor(
    private marketplaceService: LoanMarketplaceService,
    private borrowerDashboard: BorrowerDashboard,
    private router: Router
  ) {}

  ngOnInit(): void {
    const email = this.getLoggedInEmail();

    this.loading = true;
    this.marketplaceService.getListings().subscribe({
      next: (listings) => {
        this.listings = listings;
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load marketplace loans:', err);
        this.listings = [];
        this.applyFilters();
        this.loading = false;
      }
    });

    if (email) {
      this.borrowerDashboard.getDashboard(email).subscribe({
        next: (res) => {
          const dashboard = res?.dashboardData || res;
          this.investorBalance = Number(dashboard?.balance ?? 0);
        },
        error: (err) => console.error('Failed to load investor balance:', err)
      });
    }
  }

  onFilterChange(): void {
    this.first = 0;
    this.applyFilters();
  }

  onPageChange(event: PaginatorState): void {
    const nextRows = event.rows ?? this.rows;
    if (nextRows !== this.rows) {
      this.first = 0;
      this.rows = nextRows;
    } else {
      this.first = event.first ?? 0;
      this.rows = nextRows;
    }
    this.updatePage();
  }

  get totalRecords(): number {
    return this.filteredListings.length;
  }

  get showingFrom(): number {
    if (this.totalRecords === 0) return 0;
    return this.first + 1;
  }

  get showingTo(): number {
    return Math.min(this.first + this.rows, this.totalRecords);
  }

  get selectedCount(): number {
    return this.selectedLoanIds.size;
  }

  get selectedLoans(): BorrowerLoanListing[] {
    return this.listings.filter((loan) => this.selectedLoanIds.has(loan.id));
  }

  get remainingToDiversify(): number {
    return Math.max(0, this.diversifyTarget - this.selectedCount);
  }

  get tipMessage(): string {
    if (this.selectedCount === 0) {
      return 'Pick a few loans to diversify your lending.';
    }
    if (this.remainingToDiversify > 0) {
      return `Add ${this.remainingToDiversify} more loans. Spread across borrowers`;
    }
    return 'Nice diversification — review your lending summary to continue.';
  }

  /** Sum of investor allocations across selected loans. */
  get totalLendingAmount(): number {
    return this.selectedLoans.reduce((sum, loan) => sum + this.allocationAmount(loan), 0);
  }

  get totalRepaymentAmount(): number {
    return this.selectedLoans.reduce(
      (sum, loan) => sum + this.investRepayment(loan, this.allocationAmount(loan)),
      0
    );
  }

  get remainingBalance(): number {
    return this.investorBalance - this.totalLendingAmount;
  }

  get hasValidAllocations(): boolean {
    if (this.selectedCount === 0) return false;
    return this.selectedLoans.every((loan) => {
      const amount = this.allocationAmount(loan);
      return amount > 0 && amount <= loan.availableFunding;
    });
  }

  get canAffordTotal(): boolean {
    return this.totalLendingAmount > 0 && this.totalLendingAmount <= this.investorBalance;
  }

  get canProceedFromAllocate(): boolean {
    return this.hasValidAllocations && this.canAffordTotal;
  }

  get bulkDialogHeader(): string {
    if (this.bulkStep === 'allocate') return 'Allocate Investment Amounts';
    if (this.bulkStep === 'summary') return 'Investment Summary';
    return 'Confirm Bulk Lending';
  }

  get showTipSticky(): boolean {
    return !this.tipDismissed;
  }

  get showSummarySticky(): boolean {
    return this.selectedCount > 0 && !this.summaryDismissed;
  }

  isSelected(loan: BorrowerLoanListing): boolean {
    return this.selectedLoanIds.has(loan.id);
  }

  toggleLoanSelection(loan: BorrowerLoanListing): void {
    if (this.selectedLoanIds.has(loan.id)) {
      this.selectedLoanIds.delete(loan.id);
      const { [loan.id]: _removed, ...rest } = this.allocations;
      this.allocations = rest;
    } else {
      this.selectedLoanIds.add(loan.id);
      this.allocations = {
        ...this.allocations,
        [loan.id]: this.defaultAllocation(loan)
      };
      this.summaryDismissed = false;
    }
    this.selectedLoanIds = new Set(this.selectedLoanIds);

    if (this.selectedCount === 0) {
      this.summaryExpanded = false;
      this.summaryDismissed = false;
      this.reviewedDetails = false;
      this.closeBulkDialog();
    }
  }

  dismissTip(): void {
    this.tipDismissed = true;
  }

  dismissSummary(event?: Event): void {
    event?.stopPropagation();
    this.summaryDismissed = true;
    this.summaryExpanded = false;
  }

  toggleSummary(): void {
    this.summaryExpanded = !this.summaryExpanded;
  }

  openSummaryInfo(event: Event): void {
    event.stopPropagation();
    this.showSummaryInfo = true;
  }

  continueBulkLending(): void {
    if (this.selectedCount === 0) return;
    this.ensureAllocations();
    this.bulkStep = 'allocate';
    this.confirmSuccess = false;
    this.reviewedDetails = false;
    this.showBulkDialog = true;
  }

  closeBulkDialog(): void {
    this.showBulkDialog = false;
    this.bulkStep = 'allocate';
    this.confirmSuccess = false;
  }

  goToBulkStep(step: BulkStep): void {
    if (step === 'summary' && !this.canProceedFromAllocate) return;
    if (step === 'confirm' && !this.canProceedFromAllocate) return;
    this.bulkStep = step;
  }

  confirmBulkLending(): void {
    if (!this.reviewedDetails || !this.canProceedFromAllocate || this.investSubmitting) return;

    const email = this.getLoggedInEmail();
    if (!email) {
      this.investError = 'Please sign in again to invest.';
      return;
    }

    const investments = this.selectedLoans.map((loan) => ({
      loanId: loan.id,
      amount: this.allocationAmount(loan)
    }));

    this.investSubmitting = true;
    this.investError = '';

    this.marketplaceService.createInvestments(email, investments).subscribe({
      next: (res) => {
        const data = res?.data;
        this.submittedTotal = Number(data?.totalInvested ?? this.totalLendingAmount);
        this.submittedCount = Number(data?.investments?.length ?? this.selectedCount);
        this.investorBalance = Number(data?.balance ?? this.remainingBalance);
        localStorage.setItem('balance', String(this.investorBalance));
        this.confirmSuccess = true;
        this.investSubmitting = false;
        this.reloadListings();
      },
      error: (err) => {
        this.investSubmitting = false;
        this.investError =
          err?.error?.message || err?.message || 'Investment failed. Please try again.';
      }
    });
  }

  finishBulkLending(): void {
    this.showBulkDialog = false;
    this.bulkStep = 'allocate';
    this.confirmSuccess = false;
    this.investSubmitting = false;
    this.investError = '';
    this.selectedLoanIds = new Set();
    this.allocations = {};
    this.reviewedDetails = false;
    this.summaryExpanded = false;
    this.summaryDismissed = false;
  }

  goToInvestments(): void {
    this.finishBulkLending();
    this.navigateToInvestments();
  }

  navigateToInvestments(): void {
    void this.router.navigate(['/app/page/investments']);
  }

  private reloadListings(): void {
    this.loading = true;
    this.marketplaceService.getListings().subscribe({
      next: (listings) => {
        this.listings = listings;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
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

  allocationChoice(loan: BorrowerLoanListing): AmountChoice {
    return this.allocations[loan.id]?.choice ?? this.defaultAllocation(loan).choice;
  }

  allocationAmount(loan: BorrowerLoanListing): number {
    const alloc = this.allocations[loan.id] ?? this.defaultAllocation(loan);
    if (alloc.choice === 'full') {
      return loan.availableFunding;
    }
    if (alloc.choice === 'custom') {
      const custom = Number(alloc.customAmount ?? 0);
      return Math.max(0, Math.min(custom, loan.availableFunding));
    }
    return Math.min(alloc.choice, loan.availableFunding);
  }

  isPresetEnabled(loan: BorrowerLoanListing, amount: number): boolean {
    return loan.availableFunding >= amount;
  }

  isChoiceActive(loan: BorrowerLoanListing, choice: AmountChoice): boolean {
    return this.allocationChoice(loan) === choice;
  }

  setAmountChoice(loan: BorrowerLoanListing, choice: AmountChoice): void {
    if (choice !== 'full' && choice !== 'custom' && !this.isPresetEnabled(loan, choice)) {
      return;
    }

    const current = this.allocations[loan.id] ?? this.defaultAllocation(loan);
    this.allocations = {
      ...this.allocations,
      [loan.id]: {
        choice,
        customAmount:
          choice === 'custom'
            ? current.customAmount ?? Math.min(50, loan.availableFunding)
            : current.customAmount
      }
    };
  }

  setCustomAmount(loan: BorrowerLoanListing, value: number | null): void {
    const amount = value == null || Number.isNaN(Number(value)) ? null : Number(value);
    this.allocations = {
      ...this.allocations,
      [loan.id]: {
        choice: 'custom',
        customAmount: amount
      }
    };
  }

  customAmountValue(loan: BorrowerLoanListing): number | null {
    return this.allocations[loan.id]?.customAmount ?? null;
  }

  allocationError(loan: BorrowerLoanListing): string | null {
    const amount = this.allocationAmount(loan);
    if (amount <= 0) return 'Enter an amount greater than 0.';
    if (amount > loan.availableFunding) {
      return `Cannot exceed available amount ($${loan.availableFunding}).`;
    }
    return null;
  }

  fundedAmount(loan: BorrowerLoanListing): number {
    return loan.fundedAmount ?? Math.max(0, loan.approvedLoanAmount - loan.availableFunding);
  }

  fundedPercent(loan: BorrowerLoanListing): number {
    if (!loan.approvedLoanAmount) return 0;
    return Math.max(
      0,
      Math.min(100, Math.round((this.fundedAmount(loan) / loan.approvedLoanAmount) * 100))
    );
  }

  /** Illustrative repayment for a specific investment amount (flat daily rate × tenure days). */
  investRepayment(loan: BorrowerLoanListing, principal: number): number {
    const days = loan.loanTenureMonths * 30;
    return principal * (1 + (loan.annualInterestRate / 100) * days);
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

  scoreTone(score: number): string {
    if (score >= 850) return 'score-excellent';
    if (score >= 750) return 'score-strong';
    if (score >= 650) return 'score-fair';
    return 'score-watch';
  }

  private defaultAllocation(loan: BorrowerLoanListing): LoanAllocation {
    if (loan.availableFunding >= 50) {
      return { choice: 50, customAmount: null };
    }
    if (loan.availableFunding > 0) {
      return { choice: 'full', customAmount: null };
    }
    return { choice: 'custom', customAmount: 0 };
  }

  private ensureAllocations(): void {
    const next = { ...this.allocations };
    for (const loan of this.selectedLoans) {
      if (!next[loan.id]) {
        next[loan.id] = this.defaultAllocation(loan);
      }
    }
    this.allocations = next;
  }

  private applyFilters(): void {
    const query = this.searchQuery.trim().toLowerCase();

    let result = this.listings.filter((loan) => {
      const matchesSearch =
        !query ||
        loan.username.toLowerCase().includes(query) ||
        loan.borrowerId.toLowerCase().includes(query) ||
        loan.id.toLowerCase().includes(query);

      const matchesRisk = this.riskFilter === 'All' || loan.riskCategory === this.riskFilter;
      const matchesRate = this.matchesRate(loan.annualInterestRate);
      const matchesTenure = this.matchesTenure(loan.loanTenureMonths);

      return matchesSearch && matchesRisk && matchesRate && matchesTenure;
    });

    result = this.sortListings(result);
    this.filteredListings = result;
    this.updatePage();
  }

  private matchesRate(rate: number): boolean {
    if (this.rateFilter === 'All') return true;
    if (this.rateFilter === 'low') return rate >= 0.25 && rate <= 0.28;
    if (this.rateFilter === 'mid') return rate >= 0.29 && rate <= 0.32;
    if (this.rateFilter === 'high') return rate >= 0.33 && rate <= 0.35;
    return true;
  }

  private matchesTenure(months: number): boolean {
    if (this.tenureFilter === 'All') return true;
    if (this.tenureFilter === '3') return months === 3;
    if (this.tenureFilter === '6') return months === 6;
    if (this.tenureFilter === '12') return months === 12;
    if (this.tenureFilter === '24') return months === 24;
    return true;
  }

  private sortListings(list: BorrowerLoanListing[]): BorrowerLoanListing[] {
    const sorted = [...list];
    switch (this.sortBy) {
      case 'score-asc':
        return sorted.sort((a, b) => a.appScore - b.appScore);
      case 'score-desc':
        return sorted.sort((a, b) => b.appScore - a.appScore);
      case 'rate-asc':
        return sorted.sort((a, b) => a.annualInterestRate - b.annualInterestRate);
      case 'rate-desc':
        return sorted.sort((a, b) => b.annualInterestRate - a.annualInterestRate);
      case 'funding-asc':
        return sorted.sort((a, b) => a.availableFunding - b.availableFunding);
      case 'funding-desc':
        return sorted.sort((a, b) => b.availableFunding - a.availableFunding);
      default:
        return sorted;
    }
  }

  private updatePage(): void {
    if (this.first >= this.totalRecords && this.totalRecords > 0) {
      this.first = 0;
    }
    this.pagedListings = this.filteredListings.slice(this.first, this.first + this.rows);
  }
}
