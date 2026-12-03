/** Tipo de IVA de la hostelería: los precios de la carta ya lo incluyen (RN-05). */
export const IVA = 0.1;

/** Descuento de los socios activos de FitZone (RN-07). */
export const DESCUENTO_SOCIO = 0.1;

/** Redondea un importe a 2 decimales: 1.005 → 1.01. */
export function redondear(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

/** Formatea un importe en euros: 1.35 → "1,35 €"; 12500 → "12.500,00 €". */
export function formatearPrecio(valor: number): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(valor);
}

/** Base imponible de un total con IVA incluido: total / 1,10 (RN-05). */
export function calcularBase(total: number): number {
  return redondear(total / (1 + IVA));
}

/** Cuota de IVA de un total con IVA incluido: total - base (RN-05). */
export function calcularIva(total: number): number {
  return redondear(total - calcularBase(total));
}

/** Total a pagar: subtotal menos descuento, nunca negativo (RN-07). */
export function calcularTotal(subtotal: number, descuento: number): number {
  return redondear(Math.max(subtotal - descuento, 0));
}

/** Descuento de socio FitZone para un subtotal (10 %). */
export function descuentoSocio(subtotal: number): number {
  return redondear(subtotal * DESCUENTO_SOCIO);
}

/**
 * El descuento de socio y el de un cupón no se acumulan: se aplica el mayor (RN-07).
 * @param subtotal subtotal del pedido
 * @param descuentoCupon descuento del cupón (0 si no hay cupón válido)
 * @param esSocio true si el DNI es de un socio activo de FitZone
 */
export function mejorDescuento(subtotal: number, descuentoCupon: number, esSocio: boolean): number {
  const socio = esSocio ? descuentoSocio(subtotal) : 0;
  return Math.min(Math.max(socio, descuentoCupon), subtotal);
}
