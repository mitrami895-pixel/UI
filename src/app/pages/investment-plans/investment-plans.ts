import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MessageService } from 'primeng/api';
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionPanel
} from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { SliderModule } from 'primeng/slider';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { DetailPageHeader } from '../dashboard/components/detail-page-header/detail-page-header';
import { BorrowerDashboard } from '../dashboard/service/borrower-dashboard';
import { AppLoader } from '../../shared/components/app-loader/app-loader';
import { InvestmentPlan, PlanId } from './data/investment-plans.types';
import { InvestmentPlansService } from './investment-plans.service';

@Component({
  selector: 'app-investment-plans',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    Accordion,
    AccordionPanel,
    AccordionHeader,
    AccordionContent,
    SliderModule,
    TagModule,
    ButtonModule,
    DialogModule,
    ToastModule,
    DetailPageHeader,
    AppLoader
  ],
  providers: [MessageService],
  templateUrl: './investment-plans.html',
  styleUrl: './investment-plans.scss'
})
export class InvestmentPlans implements OnInit {
  title = 'Plans';
  subtitle = 'Pick a plan, choose an amount and preview your illustrative returns.';

  plans = signal<InvestmentPlan[]>([]);
  loading = signal(false);
  investorBalance = signal(0);

  selectedPlanId = signal<PlanId>('');
  /** Open accordion panel id. Empty string = all closed. */
  activePlanPanel = signal<string>('');
  amountIndex = signal(0);
  tenureMonths = signal(0);

  showConfirm = false;
  submitting = false;
  submitSuccess = false;
  submitError = '';
  reviewedDetails = false;

  plan = computed<InvestmentPlan | null>(() => {
    const list = this.plans();
    if (!list.length) return null;
    return list.find((p) => p.id === this.selectedPlanId()) ?? list[0];
  });

  amount = computed(() => {
    const plan = this.plan();
    if (!plan?.amounts?.length) return 0;
    return plan.amounts[Math.min(this.amountIndex(), plan.amounts.length - 1)];
  });

  tenure = computed(() => {
    const plan = this.plan();
    if (!plan?.tenures?.length) return { months: 0, rate: 0 };
    return plan.tenures.find((t) => t.months === this.tenureMonths()) ?? plan.tenures[0];
  });

  sliderMax = computed(() => Math.max(0, (this.plan()?.amounts?.length ?? 1) - 1));

  markers = computed(() => {
    const amounts = this.plan()?.amounts ?? [];
    const last = Math.max(1, amounts.length - 1);
    return amounts.map((value, index) => ({ value, index, left: (index / last) * 100 }));
  });

  illustration = computed(() => {
    const plan = this.plan();
    if (!plan) {
      return {
        principal: 0,
        interest: 0,
        total: 0,
        installments: 1,
        installmentAmount: 0,
        principalShare: 0
      };
    }
    const { months, rate } = this.tenure();
    const principal = this.amount();
    // Flat daily rate × tenure days (rate is % per day, e.g. 0.45–0.60).
    const days = months * 30;
    const interest = principal * (rate / 100) * days;
    const total = principal + interest;
    const installments = Math.max(1, months * (plan.installmentsPerMonth || 1));
    return {
      principal,
      interest,
      total,
      installments,
      installmentAmount: total / installments,
      principalShare: total > 0 ? Math.round((principal / total) * 100) : 0
    };
  });

  canAfford = computed(() => this.amount() > 0 && this.amount() <= this.investorBalance());

  constructor(
    private investmentPlansService: InvestmentPlansService,
    private borrowerDashboard: BorrowerDashboard,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loading.set(true);
    this.investmentPlansService.getPlans().subscribe({
      next: (plans) => {
        this.plans.set(plans);
        if (plans.length) {
          this.applyPlan(plans[0]);
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load investment plans:', err);
        this.plans.set([]);
        this.loading.set(false);
      }
    });

    const email = this.getLoggedInEmail();
    if (email) {
      this.borrowerDashboard.getDashboard(email).subscribe({
        next: (res) => {
          const dashboard = res?.dashboardData || res;
          this.investorBalance.set(Number(dashboard?.balance ?? 0));
        },
        error: (err) => console.error('Failed to load balance:', err)
      });
    }
  }

  selectPlan(id: PlanId): void {
    const plan = this.plans().find((p) => p.id === id);
    if (!plan) return;
    const previousId = this.selectedPlanId();
    this.applyPlan(plan);
    this.activePlanPanel.set(id);
    this.notifyPlanSelected(plan, previousId);
  }

  onPlanPanelChange(value: string | number | string[] | number[] | null | undefined): void {
    const id = Array.isArray(value) ? value[0] : value;
    if (id == null || id === '') {
      this.activePlanPanel.set('');
      return;
    }
    const planId = String(id);
    this.activePlanPanel.set(planId);
    const plan = this.plans().find((p) => p.id === planId);
    if (!plan) return;
    const previousId = this.selectedPlanId();
    this.applyPlan(plan);
    this.notifyPlanSelected(plan, previousId);
  }

  selectAmount(index: number): void {
    this.amountIndex.set(index);
  }

  openConfirm(): void {
    if (!this.plan() || !this.canAfford()) return;
    this.submitSuccess = false;
    this.submitError = '';
    this.reviewedDetails = false;
    this.showConfirm = true;
  }

  closeConfirm(): void {
    this.showConfirm = false;
    this.submitting = false;
    this.submitError = '';
    this.reviewedDetails = false;
  }

  confirmAddPlan(): void {
    if (!this.reviewedDetails || !this.canAfford() || this.submitting) return;
    const plan = this.plan();
    const email = this.getLoggedInEmail();
    if (!plan || !email) {
      this.submitError = 'Please sign in again to continue.';
      return;
    }

    this.submitting = true;
    this.submitError = '';

    this.investmentPlansService
      .createPlanHistory({
        email,
        planId: plan.id,
        amount: this.amount(),
        tenureMonths: this.tenure().months
      })
      .subscribe({
        next: (res) => {
          const balance = Number(res?.data?.balance);
          if (!Number.isNaN(balance)) {
            this.investorBalance.set(balance);
            localStorage.setItem('balance', String(balance));
          }
          this.submitSuccess = true;
          this.submitting = false;
        },
        error: (err) => {
          this.submitting = false;
          this.submitError =
            err?.error?.message || err?.message || 'Could not add plan. Please try again.';
        }
      });
  }

  finishSuccess(): void {
    this.closeConfirm();
    this.submitSuccess = false;
  }

  maxQuarter(plan: InvestmentPlan): number {
    return Math.max(...(plan.performance?.quarterly?.map((q) => q.value) ?? [0]));
  }

  barHeight(plan: InvestmentPlan, value: number): number {
    const values = plan.performance?.quarterly?.map((q) => q.value) ?? [0];
    const min = Math.min(...values) - 1;
    const max = Math.max(...values);
    if (max === min) return 50;
    return 30 + ((value - min) / (max - min)) * 70;
  }

  private applyPlan(plan: InvestmentPlan): void {
    this.selectedPlanId.set(plan.id);
    this.tenureMonths.set(plan.tenures?.[0]?.months ?? 0);
    this.amountIndex.set(Math.min(1, Math.max(0, (plan.amounts?.length ?? 1) - 1)));
  }

  /** Toast only when the user changes to a different plan (skips initial auto-select). */
  private notifyPlanSelected(plan: InvestmentPlan, previousId: PlanId): void {
    if (!previousId || previousId === plan.id) return;
    const tenure = plan.tenures?.[0];
    const tenureLabel = tenure
      ? `${tenure.months} months · ${tenure.rate}% / day`
      : '';
    this.messageService.add({
      severity: 'success',
      summary: 'Plan selected',
      detail: tenureLabel
        ? `You selected ${plan.name} (${tenureLabel}).`
        : `You selected ${plan.name}.`,
      life: 3200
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
}
