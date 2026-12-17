import { Component } from '@angular/core';
import { Authservice } from '../service/authservice';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { RippleModule } from 'primeng/ripple';
import { FloatLabelModule } from 'primeng/floatlabel';
import { FluidModule } from 'primeng/fluid';
import { CommonModule } from '@angular/common';
import { SelectModule } from 'primeng/select';
import { AppLoader } from '../../../shared/components/app-loader/app-loader';
import { COUNTRY_DIAL_CODES, CountryDialCode } from './data/country-dial-codes';

@Component({
  selector: 'app-register',
  imports: [
    ButtonModule,
    InputTextModule,
    FormsModule,
    RouterModule,
    RippleModule,
    DialogModule,
    FloatLabelModule,
    FluidModule,
    CommonModule,
    AppLoader,
    SelectModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  email = '';
  whatsappNumber = '';
  referralCode = '';
  showReferralCode = false;
  isLoading = false;
  errorDialog = false;
  errorMessage = '';
  errorSuggestion = '';
  emailTouched = false;
  emailError = '';
  whatsappTouched = false;
  whatsappError = '';

  readonly countries = COUNTRY_DIAL_CODES;
  selectedCountry: CountryDialCode =
    COUNTRY_DIAL_CODES.find((c) => c.iso2 === 'us') ?? COUNTRY_DIAL_CODES[0];

  private emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?){1,2}$/;

  constructor(
    private authService: Authservice,
    private router: Router
  ) {}

  get whatsappPlaceholder(): string {
    const len = this.selectedCountry.maxLength;
    return `Enter ${len}-digit number`;
  }

  private digitsOnly(value: string): string {
    return (value || '').replace(/\D/g, '');
  }

  /** Strip a single leading trunk 0 (common when pasting local numbers). */
  private normalizeNationalNumber(value: string): string {
    let digits = this.digitsOnly(value);
    if (digits.startsWith('0') && digits.length > this.selectedCountry.minLength) {
      digits = digits.slice(1);
    }
    return digits;
  }

  private buildWhatsappE164(): string {
    return `${this.selectedCountry.dialCode}${this.normalizeNationalNumber(this.whatsappNumber)}`;
  }

  validateEmail(): void {
    if (!this.email || this.email.trim().length === 0) {
      this.emailError = 'Please enter your email';
    } else if (!this.emailRegex.test(this.email.trim())) {
      this.emailError = 'Please enter a valid email address';
    } else {
      this.emailError = '';
    }
  }

  validateWhatsapp(): void {
    const national = this.normalizeNationalNumber(this.whatsappNumber);
    const { minLength, maxLength, dialCode } = this.selectedCountry;

    if (!national) {
      this.whatsappError = 'Please enter your WhatsApp number';
    } else if (national.length < minLength || national.length > maxLength) {
      this.whatsappError =
        minLength === maxLength
          ? `Enter a valid ${maxLength}-digit number for ${dialCode}`
          : `Enter ${minLength}–${maxLength} digits for ${dialCode}`;
    } else {
      this.whatsappError = '';
    }
  }

  onEmailBlur(): void {
    this.emailTouched = true;
    this.validateEmail();
  }

  onWhatsappBlur(): void {
    this.whatsappTouched = true;
    this.validateWhatsapp();
  }

  onCountryChange(): void {
    if (this.whatsappTouched) {
      this.validateWhatsapp();
    }
  }

  onWhatsappInput(value: string): void {
    this.whatsappNumber = this.digitsOnly(value).slice(0, this.selectedCountry.maxLength + 1);
    if (this.whatsappTouched) {
      this.validateWhatsapp();
    }
  }

  onRegister() {
    this.emailTouched = true;
    this.whatsappTouched = true;
    this.validateEmail();
    this.validateWhatsapp();

    if (this.emailError || this.whatsappError) {
      return;
    }

    this.isLoading = true;
    const whatsapp = this.buildWhatsappE164();
    const payload: { email: string; whatsapp: string; referralCode?: string } = {
      email: this.email.trim(),
      whatsapp
    };
    const code = this.referralCode.trim();
    if (code) {
      payload.referralCode = code;
    }

    this.authService.register(payload).subscribe({
      next: () => {
        sessionStorage.setItem('email-register', this.email.trim());
        sessionStorage.setItem('whatsapp-register', whatsapp);
        this.isLoading = false;
        this.router.navigate(['/auth/verification-new-register']);
      },
      error: (error) => {
        this.isLoading = false;
        const status = error?.status;
        const serverMessage = error?.error?.message as string | undefined;
        const serverSuggestion = error?.error?.suggestion as string | undefined;
        const isNetworkError =
          status === 0 ||
          !status ||
          String(error?.message || '')
            .toLowerCase()
            .includes('failed to fetch');

        if (isNetworkError) {
          this.errorMessage = 'We couldn’t connect to our servers';
          this.errorSuggestion =
            'Please check your internet connection and try again. If you are running the app locally, make sure the API is started on port 3000.';
        } else if (status === 409 || /already|in use|registered/i.test(serverMessage || '')) {
          this.errorMessage = serverMessage || 'This email or WhatsApp is already registered';
          this.errorSuggestion =
            serverSuggestion ||
            'Try signing in instead, or use a different email and WhatsApp number.';
        } else if (status >= 500) {
          this.errorMessage = 'Something went wrong on our side';
          this.errorSuggestion = 'Please wait a moment and try again. If it keeps happening, contact support.';
        } else {
          this.errorMessage = serverMessage || 'We couldn’t complete your registration';
          this.errorSuggestion =
            serverSuggestion || 'Please review your details and try again.';
        }
        this.errorDialog = true;
      }
    });
  }

  closeErrorDialog() {
    this.errorDialog = false;
    this.email = '';
    this.whatsappNumber = '';
    this.referralCode = '';
    this.showReferralCode = false;
    this.emailTouched = false;
    this.emailError = '';
    this.whatsappTouched = false;
    this.whatsappError = '';
    this.selectedCountry =
      COUNTRY_DIAL_CODES.find((c) => c.iso2 === 'us') ?? COUNTRY_DIAL_CODES[0];
  }
}
