import { Component, OnDestroy, OnInit, viewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { LayoutService } from '../service/layout.service';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { FormsModule } from '@angular/forms';
import { DashboardData } from '@/pages/service/dashboard-data';
import { SelectModule } from 'primeng/select';
import { FileUploadModule } from 'primeng/fileupload';
import { InputTextModule } from 'primeng/inputtext';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '@/core/services/language.service';
import { Notification } from '@/pages/service/notification';
import { AppLoader } from '@/shared/components/app-loader/app-loader';


@Component({
    selector: 'app-topbar',
    standalone: true,
    imports: [   RouterModule,
        CommonModule,
        DialogModule,
        ButtonModule,
        DrawerModule,
        FormsModule,
        SelectModule,
        FileUploadModule,
        InputTextModule,
        AppLoader,
        TranslatePipe
    ],
    templateUrl: './app.topbar.html',
    styleUrl: './app.topbar.scss'
})
export class AppTopbar implements OnInit, OnDestroy {
    verifyFileUpload = viewChild<any>('verifyFileUpload');
    displayConfirmation = false;
    private profileOpenSub?: Subscription;
    private notificationsOpenSub?: Subscription;
    userName: any = '';
    balance: any = '0.00';
    userEmail: any = '';
    showProfileDrawer = false;
    showNotificationDrawer = false;
    notificationFilter: any = 'all';
    isIdentityVerified = false;
    showVerifyDialog = false;
    documentType: any = null;
    documentNumber: any = '';
    documentTypeOptions: any[] = [
        { label: 'Passport', value: 'passport' },
        { label: 'Driver License', value: 'driver_license' },
        { label: 'National ID', value: 'national_id' },
        { label: 'Other', value: 'other' }
    ];
    showDocError = false;
    verificationStatus: any = 'pending';
    showVerifySuccessDialog = false;
    isLoading = false;
    showVerifyErrorDialog = false;
    verifyErrorMessage: any = '';
    selectedLang: any = 'en';
    showLanguageDialog = false;
    showUpdatesDialog = false;
    notifications: any[] = [];
    isNotificationsLoading = false;
    unreadNotificationCount: any = 0;
    readNotificationCount: any = 0;
    allNotificationCount: any = 0;
    showNotificationDialog = false;
    selectedNotification: any = null;
    readonly updateItems: any[] = [
        {
            id: 'lending-market',
            tag: 'Lending Market',
            date: '17 Dec 2026',
            title: 'The lending market is open for you',
            paragraphs: [
                'Browse verified borrower profiles and choose the opportunities that match how you want to lend.',
                'Filter by risk, compare terms, and fund the amount you are comfortable with — a small share or the full listing.',
                'Every commitment stays visible in My Investments, so funding progress and returns are easy to follow in one place.'
            ]
        },
        {
            id: 'best-interest-plans',
            tag: 'Plans',
            date: '12 Dec 2026',
            title: 'Plans shaped for stronger interest',
            paragraphs: [
                'Pick a plan, set your amount, and preview how interest builds across the tenure before you commit.',
                'Longer plans are built to offer the more attractive daily rates, so your capital can work harder at the pace you prefer.',
                'Plan History and Plan Returns keep each installment clear — principal, interest, and what has already been paid.'
            ]
        },
        {
            id: 'referral-income',
            tag: 'Referral',
            date: '8 Dec 2026',
            title: 'Invite friends and grow a second income',
            paragraphs: [
                'Share your referral code and earn when friends join and start lending on the platform.',
                'Eligible invites can unlock an instant reward, and your income grows as more of them stay active.',
                'Rise through membership levels as your network expands — from a first invite to a stream of income that keeps coming back to you.'
            ]
        }
    ];

    // for help and support
    showHelpSupportDialog = false;

    constructor(
        public layoutService: LayoutService,
        private router: Router,
        private dashboardData: DashboardData,
        private languageService: LanguageService,
        private notificationService: Notification
    ) {}

    ngOnInit(): void {
        this.getUserName();
        this.selectedLang = this.languageService.current;
        this.loadNotifications();
        this.profileOpenSub = this.layoutService.profileOpen$.subscribe(() => this.openProfile());
        this.notificationsOpenSub = this.layoutService.notificationsOpen$.subscribe(() => this.openNotifications());
    }

    ngOnDestroy(): void {
        this.profileOpenSub?.unsubscribe();
        this.notificationsOpenSub?.unsubscribe();
    }

    getUserName() {
        try {
            const raw = localStorage.getItem('user');
            if (!raw) return;

            const parsed = JSON.parse(raw);
            const user = parsed?.data?.user ?? parsed;

            this.userName = user?.username || user?.name || '';
            this.userEmail = user?.email ?? '';
            this.balance = localStorage.getItem('balance') ?? '0.00';
        } catch (error) {
            console.error('Error parsing user data from localStorage:', error);
            this.userName = '';
            this.userEmail = '';
            this.balance = '0.00';
        }
    }

    openProfile(): void {
        this.showProfileDrawer = true;
        this.getVerificationHistory();
    }

    toggleDarkMode() {
        this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    }

    openConfirmation() {
        this.displayConfirmation = true;
    }

    logOutConfirmation() {
        this.displayConfirmation = false;
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem('dashboardDatas');
        localStorage.removeItem('tableData_crypto');
        localStorage.removeItem('tableData_forex');
        localStorage.removeItem('tableData_commodities');
        this.router.navigate(['/auth/login']);
    }

    closeConfirmation() {
        this.displayConfirmation = false;
    }

    getVerificationHistory() {
        this.isLoading = true;
        if (!this.userEmail) {
            this.isLoading = false;
            return;
        }

        this.dashboardData.getVerificationHistory(this.userEmail).subscribe({
            next: (res: any) => {
                const list = res?.verificationHistory ?? res?.data ?? (Array.isArray(res) ? res : []);
                const latest: any = list[0];

                this.isIdentityVerified = latest?.isKycVerified === true;
                this.verificationStatus = this.normalizeStatus(latest?.status);
                this.isLoading = false;
            },
            error: (err: any) => {
                console.error('Verification history failed:', err);
                this.isLoading = false;
            }
        });
    }

    private normalizeStatus(status: any): any {
        const s = (status ?? 'pending').toLowerCase();
        if (s === 'verified' || s === 'approved') return 'verified';
        if (s === 'rejected') return 'rejected';
        return 'pending';
    }

    verifyIdentity(verifyFileUpload: any) {
        const file: any = verifyFileUpload?.files?.[0];

        if (!this.documentType || !this.documentNumber || !file) {
            this.showDocError = !file;
            return;
        }
        this.isLoading = true;

        const payload: any = new FormData();
        payload.append('documentType', this.documentType);
        payload.append('documentNumber', this.documentNumber);
        payload.append('file', file);
        payload.append('email', this.userEmail);

        this.dashboardData.verifyIdentity(payload).subscribe({
            next: () => {
                this.isLoading = false;
                this.showVerifySuccessDialog = true;
                this.getVerificationHistory();
                this.closeVerifyDialog();
            },
            error: (err: any) => {
                console.error('Verification submit failed:', err);
                this.resetVerifyForm();
                this.verifyErrorMessage = err?.error?.message || 'Something went wrong. Please try again.';
                this.isLoading = false;
                this.showVerifyErrorDialog = true;
            }
        });
    }

    openVerifyDialog() {
        this.showVerifyDialog = true;
        this.resetVerifyForm();
    }

    closeVerifyDialog() {
        this.showVerifyDialog = false;
        this.resetVerifyForm();
    }

    resetVerifyForm() {
        this.documentType = null;
        this.documentNumber = '';
        this.showDocError = false;
        this.verifyFileUpload()?.clear();
    }

    closeVerifySuccessDialog(): void {
        this.showVerifySuccessDialog = false;
        this.resetVerifyForm();
    }

    closeVerifyErrorDialog(): void {
        this.showVerifyErrorDialog = false;
        this.verifyErrorMessage = '';
        this.resetVerifyForm();
    }

    changeLanguage(lang: any) {
        this.languageService.setLanguage(lang);
        this.selectedLang = lang;
    }

    openLanguageDialog(): void {
        this.showLanguageDialog = true;
    }

    selectLanguage(lang: any): void {
        this.changeLanguage(lang);
        this.showLanguageDialog = false;
    }

    openUpdatesDialog(): void {
        this.showUpdatesDialog = true;
    }

    openNotifications(): void {
        this.notificationFilter = 'all';
        this.showNotificationDrawer = true;
        this.loadNotifications();
    }

    setNotificationFilter(filter: any): void {
        this.notificationFilter = filter;
    }

    get filteredNotifications(): any[] {
        if (this.notificationFilter === 'unread') {
            return this.notifications.filter((n: any) => n.isRead !== true);
        }
        if (this.notificationFilter === 'read') {
            return this.notifications.filter((n: any) => n.isRead === true);
        }
        return this.notifications;
    }

    loadNotifications(): void {
        if (!this.userEmail) {
            this.notifications = [];
            this.refreshNotificationCounts();
            return;
        }

        this.isNotificationsLoading = true;
        this.notificationService.getNotifications({ email: this.userEmail }).subscribe({
            next: (res: any) => {
                this.notifications = (res?.data ?? []).map((n: any) => ({
                    id: n.id,
                    title: n.title,
                    message: n.message,
                    type: n.type || 'admin',
                    isRead: n.isRead === true,
                    createdAt: n.createdAt
                }));
                this.refreshNotificationCounts();
                this.isNotificationsLoading = false;
            },
            error: () => {
                this.notifications = [];
                this.refreshNotificationCounts();
                this.isNotificationsLoading = false;
            }
        });
    }

    private refreshNotificationCounts(): void {
        this.allNotificationCount = this.notifications.length;
        this.unreadNotificationCount = this.notifications.filter((n: any) => n.isRead !== true).length;
        this.readNotificationCount = this.notifications.filter((n: any) => n.isRead === true).length;
        this.layoutService.setUnreadNotificationCount(this.unreadNotificationCount);
    }

    openNotificationDetail(item: any): void {
        this.selectedNotification = item;
        this.showNotificationDialog = true;
        this.markNotificationRead(item);
    }

    closeNotificationDialog(): void {
        this.showNotificationDialog = false;
        this.selectedNotification = null;
    }

    markNotificationRead(item: any): void {
        if (item?.isRead === true) return;
        item.isRead = true;
        this.refreshNotificationCounts();
        this.notificationService.markAsRead({ id: item.id }).subscribe({
            error: () => {
                item.isRead = false;
                this.refreshNotificationCounts();
            }
        });
    }

    markAllNotificationsRead(): void {
        if (!this.unreadNotificationCount) return;
        this.notifications.forEach((n: any) => (n.isRead = true));
        this.refreshNotificationCounts();
        this.notificationService.markAllAsRead({}).subscribe({
            error: () => this.loadNotifications()
        });
    }

    notificationIcon(type: any): any {
        switch (type) {
            case 'welcome':
                return 'pi pi-heart';
            case 'deposit':
                return 'pi pi-wallet';
            case 'withdraw':
                return 'pi pi-arrow-down';
            case 'admin':
                return 'pi pi-megaphone';
            default:
                return 'pi pi-bell';
        }
    }

    get languages(): any {
        return this.languageService.languages;
    }

    get currentLanguageLabel(): any {
        return this.languages.find((lang: any) => lang.value === this.selectedLang)?.label ?? 'English';
    }

    // for help and support
    openHelpSupportDialog(): void {
        this.showHelpSupportDialog = true;
    }
     openHelpCenter(): void {
        this.showHelpSupportDialog = false;
        this.showProfileDrawer = false;
        this.router.navigate(['/app/page/help-center']);
    }

    openPrivacyPolicy(): void {
        this.showHelpSupportDialog = false;
        this.showProfileDrawer = false;
        this.router.navigate(['/app/page/privacy-policy']);
    }

    openContactUs(): void {
        this.showHelpSupportDialog = false;
        this.showProfileDrawer = false;
        this.router.navigate(['/app/page/support']);
    }
}
