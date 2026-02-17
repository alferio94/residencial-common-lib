export interface User {
  id: string;
  email: string;
  nombre: string | null;
  apellido: string | null;
  telefono: string | null;
  rol: 'habitante' | 'vigilante' | 'comite';
  casaId: string | null;
}

export interface LoginResponse {
  user: User;
  access_token: string;
}
