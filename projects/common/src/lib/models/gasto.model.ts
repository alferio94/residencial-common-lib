export interface Gasto {
  id: string;
  descripcion: string;
  categoria: 'mantenimiento' | 'agua' | 'luz' | 'seguridad' | 'limpieza' | 'otro' | null;
  monto: number;
  fecha: string;
  facturaUrl?: string;
  registradoPor: string;
  aprobado: boolean;
  createdAt: string;
}

export interface DashboardFinanciero {
  ingresosMes: number;
  gastosMes: number;
  balance: number;
  casasMorosasCount: number;
  gastosPorCategoria: { categoria: string; total: number }[];
}
