/**
 * Error que devuelve la API (formato ProblemDetail, RFC 9457).
 * Ejemplo: { "type", "title": "Datos no válidos", "status": 400,
 *            "detail": "La petición tiene datos no válidos", "instance": "/api/v1/productos",
 *            "errores": { "precio": "El precio tiene que ser mayor que 0" } }
 */
export interface ErrorApi {
  type?: string;
  title: string;
  status: number;
  detail: string;
  instance?: string;
  /** Solo en los 400 de validación: campo → mensaje de error. */
  errores?: Record<string, string>;
}
