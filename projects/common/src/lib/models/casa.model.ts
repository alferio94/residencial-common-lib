export interface Casa {
  id: string;
  numero: string;
  calleId: string;
  estaAlDia: boolean;
}

export interface Calle {
  id: string;
  nombre: string;
  descripcion?: string;
}
