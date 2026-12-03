import { Producto } from '../models/producto';
import { normalizarTexto } from './texto';

/** Busca productos cuyo nombre contenga un texto, sin importar tildes ni mayúsculas. */
export function buscarPorNombre(productos: Producto[], texto: string): Producto[] {
  const buscado = normalizarTexto(texto);
  return productos.filter((p) => normalizarTexto(p.nombre).includes(buscado));
}

/** Productos que NO contienen un alérgeno (el mismo filtro que ?sinAlergenoId= de la API, pero en cliente). */
export function sinAlergeno(productos: Producto[], alergeno: string): Producto[] {
  return productos.filter((p) => !p.contieneAlergeno(alergeno));
}

/** Ordena por precio sin modificar el array original. */
export function ordenarPorPrecio(productos: Producto[], ascendente = true): Producto[] {
  return [...productos].sort((a, b) => (ascendente ? a.precio - b.precio : b.precio - a.precio));
}

/** Agrupa los productos por el nombre de su categoría: { "Cafés": [...], "Bollería": [...] }. */
export function agruparPorCategoria(productos: Producto[]): Record<string, Producto[]> {
  return productos.reduce<Record<string, Producto[]>>((grupos, p) => {
    (grupos[p.categoria] ??= []).push(p);
    return grupos;
  }, {});
}

/** Lista de alérgenos distintos que aparecen en los productos, ordenada alfabéticamente. */
export function alergenosDistintos(productos: Producto[]): string[] {
  const todos = productos.flatMap((p) => p.alergenos);
  return [...new Set(todos)].sort((a, b) => a.localeCompare(b, 'es'));
}
