export interface PaseVisita {
  id: string;
  habitanteId: string;
  nombreVisitante: string;
  documentoVisitante?: string;
  fechaVisita: string;
  horaInicio?: string;
  horaFin?: string;
  motivo: string;
  vehiculoPlacas?: string;
  codigoQr: string;
  estado: 'activo' | 'usado' | 'expirado' | 'cancelado';
  escaneadoPor?: string;
  escaneadoAt?: string;
  createdAt: string;
}
