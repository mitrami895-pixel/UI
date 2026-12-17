import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import {
  MEMBERSHIP_TIERS,
  MembershipLevel,
  MembershipTier,
  QualificationStatus,
  REFERRAL_HISTORY,
  REFERRAL_SUMMARY,
  REWARD_CATEGORIES,
  RewardStatus
} from './data/referral-rewards.mock';

type TagSeverity = 'success' | 'warn' | 'danger' | 'info' | 'secondary' | 'contrast';

@Component({
  selector: 'app-referral-rewards',
  standalone: true,
  imports: [CommonModule, ButtonModule, ProgressBarModule, TableModule, TagModule, TooltipModule],
  templateUrl: './referral-rewards.html',
  styleUrl: './referral-rewards.scss'
})
export class ReferralRewards {
  summary = REFERRAL_SUMMARY;
  tiers = MEMBERSHIP_TIERS;
  rewards = REWARD_CATEGORIES;
  history = REFERRAL_HISTORY;

  copied = signal(false);
  shareHint = signal('');

  summaryCards = [
    { label: 'Total Referrals', value: this.summary.totalReferrals, icon: 'pi pi-users', format: 'number' as const },
    { label: 'Active Referrals', value: this.summary.activeReferrals, icon: 'pi pi-user-plus', format: 'number' as const },
    { label: 'Qualifying Referral Volume', value: this.summary.qualifyingReferralVolume, icon: 'pi pi-chart-bar', format: 'currency' as const },
    { label: 'Instant Rewards Earned', value: this.summary.instantRewardsEarned, icon: 'pi pi-gift', format: 'currency' as const },
    { label: 'Current Membership Level', value: this.summary.currentMembershipLevel, icon: 'pi pi-verified', format: 'text' as const }
  ];

  nextTier = computed(() => {
    const order: MembershipLevel[] = ['Basic', 'Prime', 'Elite'];
    const idx = order.indexOf(this.summary.currentMembershipLevel);
    return this.tiers.find((t) => t.id === order[idx + 1]) ?? null;
  });

  referralProgress = computed(() => {
    const next = this.nextTier();
    if (!next || next.referralRequirement <= 0) return 100;
    return Math.min(100, Math.round((this.summary.eligibleReferrals / next.referralRequirement) * 100));
  });

  volumeProgress = computed(() => {
    const next = this.nextTier();
    if (!next || next.volumeRequirement <= 0) return 100;
    return Math.min(100, Math.round((this.summary.qualifyingReferralVolume / next.volumeRequirement) * 100));
  });

  isCurrent(tier: MembershipTier): boolean {
    return tier.id === this.summary.currentMembershipLevel;
  }

  isUnlocked(tier: MembershipTier): boolean {
    const order: MembershipLevel[] = ['Basic', 'Prime', 'Elite'];
    return order.indexOf(tier.id) <= order.indexOf(this.summary.currentMembershipLevel);
  }

  async copyReferralCode(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.summary.referralCode);
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }

  async shareReferralLink(): Promise<void> {
    const payload = {
      title: 'Join me on Aurexion',
      text: 'Invite more. Earn more. Use my referral link:',
      url: this.summary.referralLink
    };

    try {
      if (navigator.share) {
        await navigator.share(payload);
        this.shareHint.set('Share sheet opened');
      } else {
        await navigator.clipboard.writeText(this.summary.referralLink);
        this.shareHint.set('Link copied to clipboard');
      }
    } catch {
      this.shareHint.set('Share cancelled');
    }

    window.setTimeout(() => this.shareHint.set(''), 2500);
  }

  qualificationSeverity(status: QualificationStatus): TagSeverity {
    switch (status) {
      case 'Qualified':
        return 'success';
      case 'Pending':
        return 'warn';
      default:
        return 'secondary';
    }
  }

  rewardSeverity(status: RewardStatus): TagSeverity {
    switch (status) {
      case 'Paid':
        return 'success';
      case 'Pending':
        return 'warn';
      default:
        return 'danger';
    }
  }
}
