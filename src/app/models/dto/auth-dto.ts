/**
 * DTO de autenticación (POST /api/v1/auth/login y POST /api/v1/auth/registro).
 * OJO: estos endpoints todavía no están hechos en el back; cuando lo estén,
 * revisar que los nombres de los campos coinciden.
 */

/** Roles de CoffeeStation. */
export type Rol = 'ADMIN' | 'BARISTA' | 'CLIENTE';

/** Petición de login. */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Respuesta del servidor al hacer login (el token JWT caduca a los 60 minutos). */
export interface LoginResponse {
  token: string;
}

/** Petición de registro: alta de un usuario con rol CLIENTE. */
export interface RegistroRequest {
  nombre: string;
  email: string;
  password: string;
  dni?: string; // opcional: para el descuento de socio FitZone
}

/** Datos del usuario que mantiene la aplicación mientras dura la sesión. */
export interface UsuarioSesion {
  email: string;
  rol: Rol;
}
