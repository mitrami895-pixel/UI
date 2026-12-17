import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppMenuitem } from './app.menuitem';
import { LayoutService } from '../service/layout.service';
import { TranslatePipe } from '@ngx-translate/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Authservice } from '../../pages/auth/service/authservice';
import { menuSvg } from './app.menu-svgs';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule, TranslatePipe],
    templateUrl: './app.menu.html',
    styleUrl: './app.menu.scss'
})
export class AppMenu {
    model: any = [];
    userName: any = '';
    userEmail: any = '';
    closeSvg: any;

    constructor(
        public layoutService: LayoutService,
        private authService: Authservice,
        private sanitizer: DomSanitizer
    ) {
        this.closeSvg = this.sanitizer.bypassSecurityTrustHtml(menuSvg('close'));
    }

    get unreadBadge(): number {
        return this.layoutService.unreadNotificationCount();
    }

    get shortUserName(): string {
        const name = String(this.userName || '').trim();
        if (name.length <= 10) {
            return name;
        }
        return `${name.slice(0, 10)}…`;
    }

    ngOnInit() {
        this.initMenu();
        this.loadUser();
    }

    initMenu() {
        this.model = [
            {
                label: 'Home',
                items: [
                    { label: 'Dashboard', svg: 'home', routerLink: ['/app/dashboard'] },
                    { label: 'Transaction History', svg: 'credit-card', routerLink: ['/app/detail/transactions'] },
                    { label: 'Referral Network', svg: 'user-group', routerLink: ['/app/detail/referrals'] }
                ]
            },
            {
                label: 'Account',
                items: [
                    { label: 'Pay-in', svg: 'pay-in', routerLink: ['/app/detail/pay-in'] }
                ]
            },
            {
                label: 'Investor',
                items: [
                    { label: 'Marketplace', svg: 'marketplace', routerLink: ['/app/page/marketplace'] },
                    { label: 'Investments', svg: 'investments', routerLink: ['/app/page/investments'] },
                    { label: 'Returns', svg: 'returns', routerLink: ['/app/page/returns'] },
                    { label: 'Portfolio', svg: 'briefcase', routerLink: ['/app/page/portfolio'] }
                ]
            },
            {
                label: 'Plans',
                items: [
                    { label: 'Browse Plans', svg: 'badge-dollar-sign', routerLink: ['/app/page/plans'] },
                    { label: 'Plan History', svg: 'history', routerLink: ['/app/page/plan-history'] },
                    { label: 'Plan Returns', svg: 'package-return', routerLink: ['/app/page/plan-returns'] }
                ]
            },
            {
                label: 'Support',
                items: [
                    { label: 'Support', svg: 'support', routerLink: ['/app/page/help-center'] }
                ]
            }
        ];

        if (this.authService.isAdmin()) {
            this.model.push({
                label: 'Admin',
                items: [
                    { label: 'User List', svg: 'users', routerLink: ['/app/admin/users'] },
                    { label: 'Create Deposit', svg: 'wallet', routerLink: ['/app/admin/create-deposit'] },
                    { label: 'Send Notification', svg: 'bell-ring', routerLink: ['/app/admin/send-notification'] }
                ]
            });
        }
    }

    closeMenu() {
        this.layoutService.layoutState.update((prev) => ({
            ...prev,
            overlayMenuActive: false,
            staticMenuMobileActive: false,
            menuHoverActive: false
        }));
    }

    openProfile(): void {
        this.closeMenu();
        this.layoutService.openProfile();
    }

    openNotifications(): void {
        this.closeMenu();
        this.layoutService.openNotifications();
    }

    loadUser() {
        try {
            const parsed = JSON.parse(localStorage.getItem('user') || '{}');
            const user = parsed?.data?.user ?? parsed;
            this.userName = user?.username || user?.name || 'User';
            this.userEmail = user?.email || '';
        } catch {
            this.userName = 'User';
            this.userEmail = '';
        }
    }
}
