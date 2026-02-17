import { Component } from '@angular/core';

@Component({
  selector: 'lib-loading-spinner',
  standalone: true,
  template: `
    <div class="spinner-wrapper" aria-label="Loading" role="status">
      <div class="spinner"></div>
    </div>
  `,
  styles: [
    `
      .spinner-wrapper {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
      }

      .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid rgba(249, 115, 22, 0.2);
        border-top-color: #f97316;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ],
})
export class LoadingSpinnerComponent {}
