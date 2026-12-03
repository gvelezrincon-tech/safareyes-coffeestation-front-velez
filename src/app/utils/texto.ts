/** Quita tildes y pasa a minúsculas, para comparar textos: "Café con Leche" → "cafe con leche". */
export function normalizarTexto(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Recorta un texto largo y le añade "…": útil para las descripciones en las tarjetas. */
export function recortar(texto: string, maximo: number): string {
  return texto.length <= maximo ? texto : `${texto.slice(0, maximo - 1).trimEnd()}…`;
}

/** Pone en mayúscula la primera letra: "leche" → "Leche". */
export function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
