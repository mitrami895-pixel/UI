/** Fictional static data for the Referral & Rewards page (UI only). */

export type MembershipLevel = 'Basic' | 'Prime' | 'Elite';
export type QualificationStatus = 'Qualified' | 'Pending' | 'Not Qualified';
export type RewardStatus = 'Paid' | 'Pending' | 'Ineligible';

export interface ReferralSummary {
  totalReferrals: number;
  activeReferrals: number;
  qualifyingReferralVolume: number;
  instantRewardsEarned: number;
  currentMembershipLevel: MembershipLevel;
  referralCode: string;
  referralLink: string;
  eligibleReferrals: number;
}

export interface MembershipTier {
  id: MembershipLevel;
  name: string;
  tagline: string;
  icon: string;
  benefits: string[];
  /** Eligible referrals required to reach this tier (0 for Basic). */
  referralRequirement: number;
  /** Qualifying volume ($) required to reach this tier (0 for Basic). */
  volumeRequirement: number;
}

export interface RewardCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  eligibility: string;
  items: string[];
}

export interface ReferralHistoryItem {
  referredUser: string;
  referralId: string;
  registrationDate: string;
  qualificationStatus: QualificationStatus;
  rewardAmount: number;
  rewardStatus: RewardStatus;
}

export const REFERRAL_SUMMARY: ReferralSummary = {
  totalReferrals: 14,
  activeReferrals: 9,
  qualifyingReferralVolume: 1850,
  instantRewardsEarned: 420,
  currentMembershipLevel: 'Prime',
  referralCode: 'AUREX-9281',
  referralLink: 'https://aurexion.app/r/AUREX-9281',
  eligibleReferrals: 11
};

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'Basic',
    name: 'Basic',
    tagline: 'Default membership level with standard referral benefits.',
    icon: 'pi pi-user',
    referralRequirement: 0,
    volumeRequirement: 0,
    benefits: [
      'Standard instant referral rewards on eligible friends',
      'Access to referral history and progress tracking',
      'Share referral link and code anytime'
    ]
  },
  {
    id: 'Prime',
    name: 'Prime',
    tagline: 'Unlock after 10 eligible referrals and $1,000+ qualifying referral volume.',
    icon: 'pi pi-star',
    referralRequirement: 10,
    volumeRequirement: 1000,
    benefits: [
      'Additional reward eligibility on qualifying referrals',
      'Enhanced membership benefits and recognition badge',
      'Priority visibility for milestone bonus tracking'
    ]
  },
  {
    id: 'Elite',
    name: 'Elite',
    tagline: 'Higher referral milestones with premium reward eligibility.',
    icon: 'pi pi-crown',
    referralRequirement: 25,
    volumeRequirement: 5000,
    benefits: [
      'Premium reward eligibility on eligible referrals',
      'Exclusive membership benefits and Elite badge',
      'Loyalty benefit unlocks and milestone bonus tiers'
    ]
  }
];

export const REWARD_CATEGORIES: RewardCategory[] = [
  {
    id: 'instant',
    title: 'Instant Referral Rewards',
    icon: 'pi pi-bolt',
    description: 'One-time reward credited when a referred friend becomes eligible.',
    eligibility:
      'Friend must register with your code and complete the eligibility steps defined in the program terms. Reward amount is illustrative and may vary by campaign.',
    items: [
      'Up to $100 instant reward per eligible friend (sample)',
      'Credited after eligibility confirmation',
      'Shown under Instant Rewards Earned'
    ]
  },
  {
    id: 'milestone',
    title: 'Milestone Bonuses',
    icon: 'pi pi-flag',
    description: 'Bonus recognition when you hit referral count or volume milestones.',
    eligibility:
      'Based on eligible referrals and qualifying referral volume. Milestones are program-defined and subject to change.',
    items: [
      '10 eligible referrals → Prime unlock path',
      '25 eligible referrals → Elite unlock path',
      'Volume milestones tracked separately from investment returns'
    ]
  },
  {
    id: 'loyalty',
    title: 'Loyalty Benefits',
    icon: 'pi pi-heart',
    description: 'Ongoing recognition for sustained referral activity.',
    eligibility:
      'Available to members who maintain active referrals over time. Loyalty benefits are not investment returns or interest.',
    items: [
      'Seasonal loyalty badges',
      'Access to loyalty perk announcements',
      'Non-cash recognition for continued engagement'
    ]
  },
  {
    id: 'membership',
    title: 'Membership Benefits',
    icon: 'pi pi-verified',
    description: 'Tier-based benefits for Basic, Prime and Elite members.',
    eligibility:
      'Tied to your current membership level. Higher tiers unlock enhanced reward eligibility—not guaranteed investment returns or additional interest.',
    items: [
      'Basic: standard referral benefits',
      'Prime: additional reward eligibility',
      'Elite: premium & exclusive membership benefits'
    ]
  }
];

export const REFERRAL_HISTORY: ReferralHistoryItem[] = [
  { referredUser: 'Anita Desai', referralId: 'REF-1042', registrationDate: '2026-11-28', qualificationStatus: 'Qualified', rewardAmount: 100, rewardStatus: 'Paid' },
  { referredUser: 'Manoj Pillai', referralId: 'REF-1038', registrationDate: '2026-11-20', qualificationStatus: 'Qualified', rewardAmount: 100, rewardStatus: 'Paid' },
  { referredUser: 'Lakshmi Menon', referralId: 'REF-1031', registrationDate: '2026-11-12', qualificationStatus: 'Pending', rewardAmount: 100, rewardStatus: 'Pending' },
  { referredUser: 'Farhan Ali', referralId: 'REF-1027', registrationDate: '2026-10-30', qualificationStatus: 'Qualified', rewardAmount: 50, rewardStatus: 'Paid' },
  { referredUser: 'Geeta Rao', referralId: 'REF-1022', registrationDate: '2026-10-18', qualificationStatus: 'Not Qualified', rewardAmount: 0, rewardStatus: 'Ineligible' },
  { referredUser: 'Imran Sheikh', referralId: 'REF-1015', registrationDate: '2026-09-25', qualificationStatus: 'Qualified', rewardAmount: 100, rewardStatus: 'Paid' },
  { referredUser: 'Sneha Reddy', referralId: 'REF-1009', registrationDate: '2026-09-08', qualificationStatus: 'Qualified', rewardAmount: 70, rewardStatus: 'Paid' },
  { referredUser: 'Karthik Raja', referralId: 'REF-1004', registrationDate: '2026-08-21', qualificationStatus: 'Pending', rewardAmount: 100, rewardStatus: 'Pending' }
];
