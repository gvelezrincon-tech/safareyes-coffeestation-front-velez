import { HttpErrorResponse } from '@angular/common/http';
import { ErrorApi } from '../models/dto/error-api';

/** Traduce un error HTTP a un mensaje para el usuario. Usa el "detail" de la API cuando lo hay. */
export function mensajeDeError(err: HttpErrorResponse): string {
  const detalle = (err.error as ErrorApi | null)?.detail;
  switch (err.status) {
    case 0:
      return 'No se puede conectar con el servidor';
    case 400:
      return detalle ?? 'Datos no válidos';
    case 401:
      return 'Debes iniciar sesión';
    case 403:
      return 'No tienes permiso para realizar esta operación';
    case 404:
      return detalle ?? 'El recurso no existe';
    case 409:
      return detalle ?? 'Ya existe un registro con esos datos';
    case 422:
      // reglas de negocio: producto agotado, cupón no válido, cambio de estado no permitido…
      return detalle ?? 'La operación no cumple las reglas del negocio';
    default:
      return 'Error inesperado del servidor';
  }
}

/**
 * Errores por campo de un 400 de validación: { "precio": "El precio tiene que ser mayor que 0" }.
 * Devuelve un objeto vacío si el error no trae ese detalle.
 */
export function erroresDeCampos(err: HttpErrorResponse): Record<string, string> {
  return (err.error as ErrorApi | null)?.errores ?? {};
}
