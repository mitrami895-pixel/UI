import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { ReferralDetail } from './app/pages/dashboard/pages/referral-detail/referral-detail';
import { PayIn } from './app/pages/dashboard/pages/pay-in/pay-in';
import { TransactionsDetail } from './app/pages/dashboard/pages/transactions-detail/transactions-detail';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';

export const appRoutes: Routes = [
    {path:"",component:Landing ,data:{title:"landingPage",desc:"this page all bout user landing page" }},
    {
        path: 'app',
        component: AppLayout,
        children: [
            { path: '', redirectTo:'dashboard', pathMatch:"full" },
            { path: 'dashboard', component: Dashboard },
            { path: 'detail/referrals', component: ReferralDetail },
            { path: 'detail/transactions', component: TransactionsDetail },
            { path: 'detail/pay-in', component: PayIn },
            { path: 'page', loadChildren: () => import('./app/pages/page.routes') },
            { path: 'admin', loadChildren: () => import('./app/pages/admin/admin.routes') },
            { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') }
        ]
    },
    // { path: 'landing', component: Landing },
    { path: 'notfound', component: Notfound },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
