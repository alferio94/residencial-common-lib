export interface Pago {
  id: string;
  casaId: string;
  monto: number;
  fechaPago: string;
  mesCorrespondiente: string;
  comprobanteUrl?: string;
  registradoPor: string;
  createdAt: string;
}

export interface EstadoCuenta {
  casa: {
    id: string;
    numero: string;
    calle: string;
    estaAlDia: boolean;
  };
  pagosRecientes: Pago[];
  totalPagado: number;
  mesesPagados: string[];
  proximoMesSinPago: string | null;
}
