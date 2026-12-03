/**
 * Cuerpo de PATCH /productos/{id}/disponibilidad y PATCH /categorias/{id}/disponibilidad.
 * Ejemplo: { "disponible": false }
 */
export interface DisponibilidadRequest {
  disponible: boolean;
}
