import { Component } from '@angular/core';
import { AccountBalanceHeader } from './components/account-balance-header/account-balance-header';
import { IntroBasics } from './components/intro-basics/intro-basics';
import { ReferralOverview } from './components/referral-overview/referral-overview';
import { RecentTransactions } from './components/recent-transactions/recent-transactions';
import { ShortcutCards } from './components/shortcut-cards/shortcut-cards';

@Component({
  selector: 'app-dashboard',
  imports: [
    IntroBasics,
    AccountBalanceHeader,
    ShortcutCards,
    ReferralOverview,
    RecentTransactions
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {}
