/**
 * Página de resultados tal como la devuelve la API de CoffeeStation (Page<T> de Spring).
 * El back usa PageSerializationMode.VIA_DTO, así que los datos de la página
 * vienen agrupados dentro de "page" y no sueltos al mismo nivel que "content".
 *
 * { "content": [ ... ], "page": { "size", "number", "totalElements", "totalPages" } }
 */
export interface Page<T> {
  content: T[]; // elementos de esta página
  page: InfoPagina;
}

/** Información de la página dentro de Page<T>. */
export interface InfoPagina {
  size: number; // elementos por página
  number: number; // página actual (empieza en 0)
  totalElements: number; // total de elementos
  totalPages: number; // total de páginas
}
