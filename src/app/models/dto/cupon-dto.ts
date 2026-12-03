/** Tipos de cupón: PORCENTAJE (valor 10 = 10 %) o IMPORTE_FIJO (valor 1 = 1 €). */
export type TipoCupon = 'PORCENTAJE' | 'IMPORTE_FIJO';

/** Cupón tal como lo envía la API (CuponResponse). Endpoint 13 (POST /cupones). */
export interface CuponDTO {
  id: number;
  codigo: string;
  tipo: TipoCupon;
  valor: number;
  fechaInicio: string; // fecha y hora ISO
  fechaFin: string; // fecha y hora ISO
  maxUsos: number;
  importeMinimo: number | null;
  activo: boolean;
  emailCliente: string | null; // solo en cupones personales
}

/** Datos para crear un cupón: POST /cupones (CuponRequest). */
export interface CuponRequest {
  codigo: string;
  tipo: TipoCupon;
  valor: number; // > 0
  fechaInicio: string; // fecha y hora ISO, p. ej. "2026-11-01T00:00:00"
  fechaFin: string;
  maxUsos: number; // al menos 1
  importeMinimo?: number;
  clienteId?: number; // solo si el cupón es personal
}

/** Cuerpo de POST /cupones/validar (ValidarCuponRequest). Endpoint 14. */
export interface ValidarCuponRequest {
  codigo: string;
  subtotal: number;
  email?: string; // necesario para comprobar cupones personales (RN-06)
}

/** Respuesta de POST /cupones/validar (ValidarCuponResponse). */
export interface ValidarCuponResponse {
  valido: boolean;
  mensaje: string;
  descuento: number;
}
