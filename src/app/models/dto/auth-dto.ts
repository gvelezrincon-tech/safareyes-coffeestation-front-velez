/**
 * DTO de autenticación (POST /api/v1/auth/login y POST /api/v1/auth/registro).
 */

/** Roles de CoffeeStation. */
export type Rol = 'ADMIN' | 'BARISTA' | 'CLIENTE';

/** Petición de login: "usuario" es el email (clientes) o el nombre de usuario (personal). */
export interface LoginRequest {
  usuario: string;
  password: string;
}

/** Petición de registro: alta de un usuario con rol CLIENTE. */
export interface RegistroRequest {
  nombre: string;
  email: string;
  dni: string;
  password: string;
}

/** Datos del usuario que devuelve la API junto al token. */
export interface UsuarioSesion {
  id: number;
  nombre: string;
  rol: Rol;
  email: string | null;
  clienteId: number | null;
}

/** Respuesta de login y registro (el token JWT caduca a los 60 minutos). */
export interface AuthResponse {
  token: string;
  tipo: string;
  /** Segundos de validez del token. */
  expiraEn: number;
  usuario: UsuarioSesion;
}
