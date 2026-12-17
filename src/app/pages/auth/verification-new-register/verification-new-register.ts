import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { RippleModule } from 'primeng/ripple';
import { Authservice } from '../service/authservice';
import { AppLoader } from '../../../shared/components/app-loader/app-loader';

@Component({
  selector: 'app-verification-new-register',
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    FloatLabelModule,
    AppLoader,
    RippleModule,
  ],
  templateUrl: './verification-new-register.html',
  styleUrl: './verification-new-register.scss',
})
export class VerificationNewRegister implements OnInit, OnDestroy {
  private static readonly OTP_SECONDS = 120;

  verificationCode = '';
  displayEmail = '';
  registerEmail = '';
  helpDialog = false;
  isLoading = false;

  errorDialog = false;
  errorMessage: any;
  errorSuggestion: any;

  secondsLeft = VerificationNewRegister.OTP_SECONDS;
  isExpired = false;
  private timerId: ReturnType<typeof setInterval> | null = null;

  constructor(
    private router: Router,
    private authService: Authservice
  ) {}

  ngOnInit(): void {
    this.loadRegisterContact();
    this.startTimer();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  get timerLabel(): string {
    const m = Math.floor(this.secondsLeft / 60);
    const s = this.secondsLeft % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  get resendLabel(): string {
    if (this.isExpired || this.secondsLeft <= 0) {
      return 'Resend OTP';
    }
    return `Resend OTP in ${this.timerLabel}`;
  }

  private maskEmail(value: string): string {
    const [local, domain] = value.split('@');
    if (!local || !domain) {
      return value;
    }
    if (local.length <= 2) {
      return `${local[0] || ''}***@${domain}`;
    }
    return `${local.slice(0, 2)}****@${domain}`;
  }

  loadRegisterContact(): void {
    const email = sessionStorage.getItem('email-register')?.trim() || '';
    this.registerEmail = email;
    this.displayEmail = email ? this.maskEmail(email) : 'your email';

    if (!email) {
      this.router.navigate(['/auth/register']);
    }
  }

  private clearTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private startTimer(): void {
    this.clearTimer();
    this.secondsLeft = VerificationNewRegister.OTP_SECONDS;
    this.isExpired = false;
    this.timerId = setInterval(() => {
      this.secondsLeft -= 1;
      if (this.secondsLeft <= 0) {
        this.secondsLeft = 0;
        this.isExpired = true;
        this.clearTimer();
      }
    }, 1000);
  }

  onOtpInput(value: string): void {
    this.verificationCode = String(value || '')
      .replace(/\D/g, '')
      .slice(0, 6);
  }

  isCodeComplete(): boolean {
    return this.verificationCode.length === 6;
  }

  openHelpDialog(): void {
    this.helpDialog = true;
  }

  closeHelpDialog(): void {
    this.helpDialog = false;
  }

  onResendOtp(): void {
    if (!this.isExpired && this.secondsLeft > 0) {
      return;
    }
    if (!this.registerEmail) {
      this.errorMessage = 'Missing registration email. Please register again.';
      this.errorSuggestion = 'Go back to register and enter your email.';
      this.errorDialog = true;
      return;
    }
    this.isLoading = true;
    this.verificationCode = '';
    this.authService
      .resendActivationCode({
        email: this.registerEmail,
      })
      .subscribe({
        next: () => {
          this.isLoading = false;
          this.startTimer();
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Could not resend OTP. Please try again.';
          this.errorSuggestion =
            error.error?.suggestion || 'Please wait a moment and try resending.';
          this.errorDialog = true;
        },
      });
  }

  onContinue(): void {
    if (!this.isCodeComplete() || this.isExpired) return;
    this.isLoading = true;
    const payload = {
      email: this.registerEmail,
      code: this.verificationCode.trim(),
    };

    this.authService.verifyActivationCode(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.clearTimer();
        this.router.navigate(['/auth/create-password']);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Verification failed. Please try again.';
        this.errorSuggestion =
          error.error?.suggestion ||
          'Please check the email OTP and try again, or request a new code.';
        this.errorDialog = true;
      },
    });
  }

  closeErrorDialog() {
    this.errorDialog = false;
    this.errorMessage = '';
    this.errorSuggestion = '';
  }
}
