import { Component } from '@angular/core';
import { TabsModule } from 'primeng/tabs';
import { DetailPageHeader } from '../dashboard/components/detail-page-header/detail-page-header';
import { PortfolioPanel } from './components/portfolio-panel/portfolio-panel';
import { LUMP_SUM_PORTFOLIO, MANUAL_PORTFOLIO, Portfolio, PortfolioType } from './data/portfolio.mock';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [TabsModule, DetailPageHeader, PortfolioPanel],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss'
})
export class PortfolioPage {
  title = 'Portfolio';
  subtitle = 'Track your lending performance across Manual and Investment Plans portfolios.';

  activeTab: PortfolioType = 'manual';

  portfolios: { value: PortfolioType; label: string; data: Portfolio }[] = [
    { value: 'manual', label: 'Manual', data: MANUAL_PORTFOLIO },
    { value: 'lumpsum', label: 'Investment Plans', data: LUMP_SUM_PORTFOLIO }
  ];
}
