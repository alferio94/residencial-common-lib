import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

export type StatusBadgeType = 'pase' | 'pago' | 'gasto';

@Component({
  selector: 'lib-status-badge',
  standalone: true,
  imports: [NgClass],
  template: `
    <span
      [ngClass]="badgeClass"
      style="display:inline-block; padding: 2px 10px; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.05em;"
    >
      {{ label }}
    </span>
  `,
})
export class StatusBadgeComponent {
  @Input() status: string = '';
  @Input() type: StatusBadgeType = 'pase';

  get label(): string {
    return this.status;
  }

  get badgeClass(): Record<string, boolean> {
    const active = this.isActive();
    const pending = this.isPending();
    const neutral = this.isNeutral();

    return {
      'badge--active': active,
      'badge--pending': pending,
      'badge--neutral': neutral,
    };
  }

  private isActive(): boolean {
    const activeStatuses: Record<StatusBadgeType, string[]> = {
      pase: ['activo'],
      pago: ['pagado'],
      gasto: ['aprobado'],
    };
    return activeStatuses[this.type]?.includes(this.status) ?? false;
  }

  private isPending(): boolean {
    const pendingStatuses: Record<StatusBadgeType, string[]> = {
      pase: ['expirado'],
      pago: ['pendiente'],
      gasto: ['pendiente'],
    };
    return pendingStatuses[this.type]?.includes(this.status) ?? false;
  }

  private isNeutral(): boolean {
    const neutralStatuses: Record<StatusBadgeType, string[]> = {
      pase: ['usado', 'cancelado'],
      pago: ['cancelado'],
      gasto: ['rechazado', 'cancelado'],
    };
    return neutralStatuses[this.type]?.includes(this.status) ?? false;
  }
}
