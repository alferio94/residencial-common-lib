import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'currencyMxn', standalone: true })
export class CurrencyMxnPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) return '';

    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }
}
