import { CommonModule } from '@angular/common';
import { Component, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    @if (overlay) {
      <div class="app-loader-overlay" role="status" aria-live="polite" aria-busy="true">
        <div class="app-loader-wrap">
          <div
            class="loader"
            [class.loader-sm]="size === 'sm'"
            [class.loader-lg]="size === 'lg'"
          ></div>
          @if (label) {
            <p class="app-loader-label">{{ label }}</p>
          }
        </div>
      </div>
    } @else {
      <div class="app-loader-inline" role="status" aria-live="polite" aria-busy="true">
        <div
          class="loader"
          [class.loader-sm]="size === 'sm'"
          [class.loader-lg]="size === 'lg'"
        ></div>
        @if (label) {
          <p class="app-loader-label">{{ label }}</p>
        }
      </div>
    }
  `,
  styles: [
    `
      app-loader {
        display: contents;
      }

      .app-loader-overlay {
        position: fixed;
        inset: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.45);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
      }

      .app-loader-wrap,
      .app-loader-inline {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.85rem;
      }

      .app-loader-label {
        margin: 0;
        font-size: 0.9rem;
        font-weight: 600;
        color: #334155;
        text-align: center;
        max-width: 16rem;
      }

      .loader {
        width: 50px;
        aspect-ratio: 1;
        display: grid;
        animation: app-loader-spin 4s infinite;
      }

      .loader-sm {
        width: 32px;
      }

      .loader-lg {
        width: 64px;
      }

      .loader::before,
      .loader::after {
        content: '';
        grid-area: 1 / 1;
        border: 8px solid;
        border-radius: 50%;
        border-color: #ef4444 #ef4444 transparent transparent;
        animation: app-loader-spin 1s infinite linear;
      }

      .loader-sm::before,
      .loader-sm::after {
        border-width: 5px;
      }

      .loader-lg::before,
      .loader-lg::after {
        border-width: 10px;
      }

      .loader::after {
        border-color: transparent transparent #3b82f6 #3b82f6;
        animation-direction: reverse;
      }

      @keyframes app-loader-spin {
        100% {
          transform: rotate(1turn);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .loader,
        .loader::before,
        .loader::after {
          animation: none;
        }
      }
    `
  ]
})
export class AppLoader {
  /** Full-screen dimmed overlay (auth/page blocking). */
  @Input() overlay = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() label = '';
}
