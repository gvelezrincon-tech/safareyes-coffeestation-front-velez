/** Añade un 0 delante si hace falta: 5 → "05". */
function dosCifras(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Fecha en formato yyyy-MM-dd, el que espera la API en ?fecha=, ?desde= y ?hasta=.
 * Usa la hora local (toISOString usaría UTC y podría dar el día anterior de madrugada).
 */
export function fechaIso(fecha: Date = new Date()): string {
  return `${fecha.getFullYear()}-${dosCifras(fecha.getMonth() + 1)}-${dosCifras(fecha.getDate())}`;
}

/** Fecha para mostrar: "03/12/2026". */
export function formatearFecha(fecha: Date): string {
  return `${dosCifras(fecha.getDate())}/${dosCifras(fecha.getMonth() + 1)}/${fecha.getFullYear()}`;
}

/** Hora para mostrar: "09:05". */
export function formatearHora(fecha: Date): string {
  return `${dosCifras(fecha.getHours())}:${dosCifras(fecha.getMinutes())}`;
}

/** Fecha y hora para mostrar: "03/12/2026 09:05". */
export function formatearFechaHora(fecha: Date): string {
  return `${formatearFecha(fecha)} ${formatearHora(fecha)}`;
}

/** Minutos enteros que han pasado desde una fecha hasta ahora (o hasta la fecha indicada). */
export function minutosTranscurridos(desde: Date, hasta: Date = new Date()): number {
  return Math.max(Math.floor((hasta.getTime() - desde.getTime()) / 60000), 0);
}

/** Tiempo de espera en texto: 0 → "ahora mismo", 7 → "hace 7 min", 75 → "hace 1 h 15 min". */
export function formatearEspera(minutos: number): string {
  if (minutos < 1) {
    return 'ahora mismo';
  }
  if (minutos < 60) {
    return `hace ${minutos} min`;
  }
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto === 0 ? `hace ${horas} h` : `hace ${horas} h ${resto} min`;
}

/** Primer día del mes de una fecha (para el "desde" por defecto del ranking de productos). */
export function primerDiaDelMes(fecha: Date = new Date()): Date {
  return new Date(fecha.getFullYear(), fecha.getMonth(), 1);
}
