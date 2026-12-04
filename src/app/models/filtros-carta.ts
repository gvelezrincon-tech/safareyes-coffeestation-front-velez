/**
 * Filtros de la carta. Son los parámetros opcionales de GET /productos (endpoint 1):
 * ?categoriaId=&texto=&precioMax=&disponible=&sinAlergenoId=
 */
export interface FiltrosCarta {
  categoriaId?: number;
  texto?: string;
  precioMax?: number;
  disponible?: boolean;
  sinAlergenoId?: number;
}

/** Alérgeno para elegir en el filtro "sin alérgeno" (id que espera la API y nombre que se muestra). */
export interface OpcionAlergeno {
  id: number;
  nombre: string;
}
