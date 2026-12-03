/**
 * Categoría tal como la envía la API (CategoriaResponse).
 * Endpoints 7 (GET /categorias) y 8 (PATCH /categorias/{id}/disponibilidad).
 */
export interface CategoriaDTO {
  id: number;
  nombre: string;
  disponible: boolean;
  productosActivos: number; // nº de productos activos de la categoría
}
