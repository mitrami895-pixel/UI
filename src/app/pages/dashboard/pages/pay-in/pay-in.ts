import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DetailPageHeader } from '../../components/detail-page-header/detail-page-header';

@Component({
  selector: 'app-pay-in',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, TagModule, DetailPageHeader],
  templateUrl: './pay-in.html',
  styleUrl: './pay-in.scss'
})
export class PayIn {
  /** Demo USDT (TRC20) receiving address for UI. */
  readonly network = 'TRC20';
  readonly asset = 'USDT';
  readonly walletAddress = 'TXk9m2RqP7vLwYhNc8sJd4FbUaE1ZoQpLm';
  readonly minPayIn = 10;

  copied = false;

  get qrImageUrl(): string {
    const data = encodeURIComponent(this.walletAddress);
    return `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&data=${data}`;
  }

  copyAddress(): void {
    navigator.clipboard?.writeText(this.walletAddress).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 1800);
    });
  }
}
