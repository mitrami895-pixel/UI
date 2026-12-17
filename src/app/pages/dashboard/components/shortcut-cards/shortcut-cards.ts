import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-shortcut-cards',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './shortcut-cards.html',
  styleUrl: './shortcut-cards.scss'
})
export class ShortcutCards {
  cards = [
    { name: 'Marketplace', link: '/app/page/marketplace', image: 'assets/media/images/dashboard/shortcut/marketplace.png' },
    { name: 'Investments', link: '/app/page/investments', image: 'assets/media/images/dashboard/shortcut/investments.png' },
    { name: 'Portfolio', link: '/app/page/portfolio', image: 'assets/media/images/dashboard/shortcut/Portfolio.png' },
    { name: 'Returns', link: '/app/page/returns', image: 'assets/media/images/dashboard/shortcut/returns.png' },
    { name: 'Browse Plans', link: '/app/page/plans', image: 'assets/media/images/dashboard/shortcut/browse-plans.png' },
    { name: 'Plan History', link: '/app/page/plan-history', image: 'assets/media/images/dashboard/shortcut/plan-history.png' },
    { name: 'Plan Returns', link: '/app/page/plan-returns', image: 'assets/media/images/dashboard/shortcut/returns.png' },
    { name: 'Referral Network', link: '/app/detail/referrals', image: 'assets/media/images/dashboard/shortcut/referal-network.png' },
    { name: 'Reward / Earn', link: '/app/page/referral-rewards', image: 'assets/media/images/dashboard/shortcut/rewar-earn.png' },
    { name: 'Pay-in', link: '/app/detail/pay-in', image: 'assets/media/images/dashboard/shortcut/pay-in.png' },
    { name: 'Pay-out', link: '/app/detail/transactions', image: 'assets/media/images/dashboard/shortcut/pay-out.png' },
    { name: 'Transaction History', link: '/app/detail/transactions', image: 'assets/media/images/dashboard/shortcut/transaction-history.png' }
  ];
}
