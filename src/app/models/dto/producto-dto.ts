/**
 * Producto tal como lo envía la API (ProductoResponse).
 * Endpoints 1 (GET /productos), 2 (GET /productos/{id}), 3, 4 y 5.
 */
export interface ProductoDTO {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number; // con IVA incluido (10 %)
  disponible: boolean;
  categoria: string; // nombre de la categoría
  alergenos: string[]; // nombres de los alérgenos
}

/**
 * Datos para crear (POST /productos) o modificar (PUT /productos/{id}) un producto (ProductoRequest).
 * No lleva id: en el alta lo pone el servidor y en la edición va en la URL.
 */
export interface ProductoRequest {
  nombre: string; // obligatorio, máx. 100 caracteres
  descripcion?: string; // máx. 255 caracteres
  precio: number; // > 0, como mucho 2 decimales
  categoriaId: number;
  alergenosIds?: number[];
}
