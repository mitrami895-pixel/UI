import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AccordionModule } from 'primeng/accordion';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CarouselModule } from 'primeng/carousel';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-intro-basics',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    AccordionModule,
    AvatarModule,
    ButtonModule,
    CarouselModule,
    InputTextModule,
    TagModule
  ],
  templateUrl: './intro-basics.html',
  styleUrl: './intro-basics.scss'
})
export class IntroBasics {
  platformName = 'Crediluxa';

  investAmount: any = 50;
  quickAmounts: any[] = [100, 500, 1000];
  liveLoanCount: any = 2171;

  trendingFeatures: any[] = [
    {
      title: 'Repeated Loans',
      image: 'assets/media/images/dashboard/trendingFeatures/repeat_1_trending.png'
    },
    {
      title: 'Earn Daily',
      image: 'assets/media/images/dashboard/trendingFeatures/earn_daily_1_trending.png'
    },
    {
      title: 'Earn Monthly',
      image: 'assets/media/images/dashboard/trendingFeatures/earn_monthly_1_trending.png'
    },
    {
      title: 'Filling Fast',
      image: 'assets/media/images/dashboard/trendingFeatures/filing_fast_1_trending.png'
    }
  ];

  trendingBadges: any[] = [
    {
      title: 'Refer & Earn',
      description: 'Invite friends and earn referral rewards.',
      image: 'assets/media/images/dashboard/trendingFeatures/trending_referal.png',
      link: '/app/detail/referrals'
    },
    {
      title: 'Secure & Verified',
      description: 'Explore verified borrower profiles and loan details.',
      image: 'assets/media/images/dashboard/trendingFeatures/trending_calculate_return.png',
      link: '/app/page/marketplace'
    }
  ];

  trustResponsiveOptions: any[] = [
    { breakpoint: '1400px', numVisible: 1, numScroll: 1 },
    { breakpoint: '1024px', numVisible: 1, numScroll: 1 },
    { breakpoint: '768px', numVisible: 1, numScroll: 1 },
    { breakpoint: '560px', numVisible: 1, numScroll: 1 }
  ];

  /**
 * Each slide is its image (the heading and bullets are part of the picture); title/description are used
 * as the accessible text.
 */
  trustSlides: any[] = [
    {
      title: 'Build long-term wealth',
      description: 'Historically, 8 out of 10 users earned 15%+ p.a. when diversifying investments across 100+ loans.',
      image: 'assets/media/images/dashboard/trust-investors/Why_investors_trust_1.png'
    },
    {
      title: 'Why investors trust Crediluxa',
      description: 'Verified borrower profiles, security-first practices and transparent loan details.',
      image: 'assets/media/images/dashboard/trust-investors/Why_investors_trust_2.png'
    },
    {
      title: 'Trusted by lenders',
      description: 'Review rates, tenure, repayment schedule, fees and risk information before you invest.',
      image: 'assets/media/images/dashboard/trust-investors/Why_investors_trust_3.png'
    }
  ];

  ratedImage = 'assets/media/images/dashboard/trust-investors-count/calculate-return-graph.png';

  starScale: number[] = [1, 2, 3, 4, 5];

  /** Placeholder testimonial — replace with real, consented investor feedback before release. */
  testimonials: any[] = [
    {
      quote:
        "I've earned over 20% returns with Crediluxa, better than FDs or mutual funds. The platform is easy, with clear repayment details.",
      name: 'Alex Morgan',
      country: 'United States',
      rating: 5
    },
    {
      quote:
        'Daily repayments make it simple to see my money working. Loan details and risk information are easy to understand before I invest.',
      name: 'Priya Nair',
      country: 'India',
      rating: 5
    },
    {
      quote:
        'I like that I can spread small amounts across many loans instead of depending on one borrower.',
      name: 'Daniel Weber',
      country: 'Germany',
      rating: 4
    },
    {
      quote:
        'The borrower profiles and App Score helped me compare options quickly. The whole experience feels clear and organised.',
      name: 'Sofia Alvarez',
      country: 'Spain',
      rating: 5
    },
    {
      quote:
        'Monthly repayment schedules fit my budget well, and tracking returns from the dashboard is very convenient.',
      name: 'Kenji Watanabe',
      country: 'Japan',
      rating: 4
    },
    {
      quote:
        'Getting started was straightforward. I began with a small amount and increased it as I got comfortable.',
      name: 'Amara Okafor',
      country: 'Nigeria',
      rating: 5
    }
  ];

  /** FAQ copy — have compliance/legal review the claims (regulation, data points, approval rate, returns) before release. */
  faqs: any[] = [
    {
      question: 'How does the platform work?',
      answer:
        'Borrowers apply for loans and are evaluated across 660+ data points, including credit score, income, repayment history, employment, and more. Approved borrowers are listed on the platform. As a lender, you can review borrower details, choose who to lend to, and earn interest based on borrower repayments.'
    },
    {
      question: 'Is my money safe?',
      answer:
        'P2P lending involves risk, and your capital is not guaranteed. Crediluxa is RBI-regulated and verifies borrowers through multiple credit and risk assessment checks before listing them on the platform. You can review borrower details before lending. Historical lender performance has varied, and earnings depend on borrower repayments. Diversifying across borrowers can help manage risk.'
    },
    {
      question: 'How does Crediluxa verify borrowers?',
      answer:
        "Every borrower is assessed across 660+ data points, including banking behaviour, income patterns, spending habits, and bureau data. The assessment goes beyond credit scores to evaluate repayment capacity and financial discipline. Only 10–15% of applicants are approved based on Crediluxa's eligibility and risk assessment criteria."
    },
    {
      question: 'Are my returns guaranteed?',
      answer:
        'No. Earnings depend on borrower repayments, and delays or defaults can affect the interest you earn and the repayment of principal. Diversifying across borrowers, lending regularly, and reinvesting repayments can help manage risk. Historically, well-diversified lenders on Crediluxa have earned 12–15% p.a. XIRR, but past performance does not guarantee future earnings.'
    }
  ];

  /** Full-width card: 2 testimonials at a time, 1 on mobile. */
  testimonialResponsiveOptions: any[] = [
    { breakpoint: '767px', numVisible: 1, numScroll: 1 }
  ];

  /** Wide screens show the videos in a narrower column (1 visible); tablet shows 2; mobile shows 1. */
  videoResponsiveOptions: any[] = [
    { breakpoint: '1279px', numVisible: 2, numScroll: 1 },
    { breakpoint: '767px', numVisible: 1, numScroll: 1 }
  ];

  /** Four video slots, intentionally empty. Set `src` (and optional `poster`) to show a video. */
  aboutVideos: any[] = [
    { title: 'Video 1', src: '', poster: '' },
    { title: 'Video 2', src: '', poster: '' },
    { title: 'Video 3', src: '', poster: '' },
    { title: 'Video 4', src: '', poster: '' }
  ];

  /** Placeholder outlet names — replace with real press features (and logos) before release. */
  /** Press logos shown in "Proudly featured in". Each image already contains the outlet's logo. */
  featuredIn: any[] = [
    { name: 'Moneycontrol', image: 'assets/media/images/dashboard/proudly-featured/proudly-featured-1.png' },
    { name: 'Mint', image: 'assets/media/images/dashboard/proudly-featured/proudly-featured-2.png' },
    { name: 'BusinessLine', image: 'assets/media/images/dashboard/proudly-featured/proudly-featured-3.png' },
    { name: 'The Economic Times', image: 'assets/media/images/dashboard/proudly-featured/proudly-featured-4.png' },
    { name: 'Financial Express', image: 'assets/media/images/dashboard/proudly-featured/proudly-featured-5.png' },
    { name: 'YourStory', image: 'assets/media/images/dashboard/proudly-featured/proudly-featured-6.png' }
  ];

  /** Placeholder figures — replace with real Crediluxa numbers before release. */
  ratedStats: any[] = [
    { value: '22,000 Cr+', label: 'Lent by users', image: 'assets/media/images/dashboard/trust-investors-count/trusted_count.png' },
    { value: '5 Cr+', label: 'Trusted users', image: 'assets/media/images/dashboard/trust-investors-count/user_count.png' },
    { value: '4.4+', label: 'Overall rating', image: 'assets/media/images/dashboard/trust-investors-count/rate_point.png' }
  ];

  /** 'monthly' = short x2 + mid x1, 'daily' = daily repayment cards. */
  tenureView: 'monthly' | 'daily' = 'monthly';

  /** Illustrative sample data for the UI only. */
  tenureCardsMonthly: any[] = [
    {
      term: 'Short Term',
      tenure: '5 months',
      minInvestment: 50,
      repayment: 'Monthly',
      returns: '12-15%'
    },
    {
      term: 'Short Term',
      tenure: '3 months',
      minInvestment: 50,
      repayment: 'Monthly',
      returns: '11-14%'
    },
    {
      term: 'Mid Term',
      tenure: '9 months',
      minInvestment: 100,
      repayment: 'Monthly',
      returns: '13-16%'
    }
  ];

  tenureCardsDaily: any[] = [
    {
      term: 'Short Term',
      tenure: '30 days',
      minInvestment: 50,
      repayment: 'Daily',
      returns: '12-14%'
    },
    {
      term: 'Short Term',
      tenure: '60 days',
      minInvestment: 50,
      repayment: 'Daily',
      returns: '13-15%'
    },
    {
      term: 'Mid Term',
      tenure: '90 days',
      minInvestment: 100,
      repayment: 'Daily',
      returns: '14-17%'
    }
  ];

  get tenureCards(): any[] {
    return this.tenureView === 'monthly' ? this.tenureCardsMonthly : this.tenureCardsDaily;
  }

  get tenureViewLabel(): string {
    return this.tenureView === 'monthly' ? 'Monthly repayment' : 'Daily repayment';
  }

  toggleTenureView(): void {
    this.tenureView = this.tenureView === 'monthly' ? 'daily' : 'monthly';
  }

  constructor(private router: Router) {}

  selectQuickAmount(amount: any): void {
    this.investAmount = amount;
  }

  isQuickSelected(amount: any): boolean {
    return Number(this.investAmount) === Number(amount);
  }

  getStarted(): void {
    this.router.navigate(['/app/page/marketplace'], {
      queryParams: { amount: this.investAmount || 50 }
    });
  }

  responsiveOptions: any[] = [
    { breakpoint: '1400px', numVisible: 1, numScroll: 1 },
    { breakpoint: '1024px', numVisible: 1, numScroll: 1 },
    { breakpoint: '768px', numVisible: 1, numScroll: 1 },
    { breakpoint: '560px', numVisible: 1, numScroll: 1 }
  ];

  /**
   * Slides with `banner: true` show the image only (the headline, subtitle and button are part of the
   * image) and the whole banner links to `ctaLink`. title/description/ctaLabel are used for accessibility.
   */
  slides: any[] = [
    {
      banner: true,
      title: 'Largest P2P lending platform',
      description: 'Invest on a verified, registered platform.',
      image: 'assets/media/images/dashboard/banner/largestplatform.png',
      ctaLabel: 'Start Investing',
      ctaLink: '/app/page/marketplace'
    },
    {
      banner: true,
      title: 'Diversify your portfolio',
      description: 'Beyond stocks, mutual funds, FDs and real estate.',
      image: 'assets/media/images/dashboard/banner/diverisify.png',
      ctaLabel: 'Start Investing',
      ctaLink: '/app/page/marketplace'
    },
    {
      banner: true,
      title: '8 out of 10 lenders earned over 15% p.a.*',
      description: 'Historical earnings on Crediluxa.',
      image: 'assets/media/images/dashboard/banner/earnedlenders.png',
      ctaLabel: 'Start Investing',
      ctaLink: '/app/page/marketplace'
    },
    {
      banner: true,
      title: 'Lend to verified borrowers & earn interest',
      description: 'Receive principal + interest: daily or monthly.',
      image: 'assets/media/images/dashboard/banner/lendtoverified.png',
      ctaLabel: 'Start Investing',
      ctaLink: '/app/page/marketplace'
    }
  ];

  /** Wide screens show this card in a narrow column (1 visible); tablet shows 2; mobile shows 1. */
  howItWorksResponsiveOptions: any[] = [
    { breakpoint: '1279px', numVisible: 2, numScroll: 1 },
    { breakpoint: '767px', numVisible: 1, numScroll: 1 }
  ];

  /**
   * Each step is shown as its image (the headline is part of the picture); title/description are used
   * as the accessible text.
   */
  howItWorksSteps: any[] = [
    {
      step: '1',
      title: 'Add money you want to invest',
      description: 'Choose the amount you want to invest and add funds securely to your account.',
      image: 'assets/media/images/dashboard/howItWorks/How_it_works_step1.png'
    },
    {
      step: '2',
      title: 'Browse & choose loans',
      description: 'Explore available loan opportunities and select the borrowers you want to invest in.',
      image: 'assets/media/images/dashboard/howItWorks/How_it_works_step2.png'
    },
    {
      step: '3',
      title: 'Set your investment amount',
      description: 'Enter the amount you wish to invest in each selected loan based on your budget.',
      image: 'assets/media/images/dashboard/howItWorks/How_it_works_step3.png'
    },
    {
      step: '4',
      title: 'Invest & start earning',
      description:
        "Complete your investment and start receiving returns based on the loan's daily or monthly repayment schedule.",
      image: 'assets/media/images/dashboard/howItWorks/How_it_works_step4.png'
    }
  ];
}
