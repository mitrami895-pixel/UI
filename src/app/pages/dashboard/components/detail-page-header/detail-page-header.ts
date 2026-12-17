import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-detail-page-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule],
  template: `
    <div class="mb-5">
      <p-button
        label="Back to Dashboard"
        icon="pi pi-arrow-left"
        styleClass="detail-back-btn mb-3"
        routerLink="/app/dashboard"
      />
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 class="m-0 text-xl font-bold text-slate-900 sm:text-2xl">{{ title }}</h1>
          @if (subtitle) {
            <p class="mt-1 m-0 text-sm text-slate-500">{{ subtitle }}</p>
          }
        </div>
        <div class="header-actions shrink-0">
          <ng-content select="[headerActions]"></ng-content>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host ::ng-deep .detail-back-btn {
        font-weight: 700;
        background: rgba(0, 153, 227, 0.12);
        border-color: rgba(0, 153, 227, 0.22);
        color: #0077b3;
      }

      :host ::ng-deep .detail-back-btn:hover {
        background: rgba(0, 153, 227, 0.2) !important;
        border-color: rgba(0, 153, 227, 0.35) !important;
        color: #006299 !important;
      }
    `
  ]
})
export class DetailPageHeader {
  @Input() title: any = '';
  @Input() subtitle: any = '';
}
