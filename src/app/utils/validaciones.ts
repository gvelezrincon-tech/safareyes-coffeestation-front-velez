/** Letras de control del DNI, en el orden del resto de dividir entre 23. */
const LETRAS_DNI = 'TRWAGMYFPDXBNJZSQVHLCKE';

/** Pone un DNI en mayúsculas y sin espacios ni guiones: "12345678-z" → "12345678Z". */
export function normalizarDni(dni: string): string {
  return dni.trim().toUpperCase().replace(/[\s-]/g, '');
}

/**
 * Comprueba que un DNI tiene 8 números y una letra, y que la letra es la correcta.
 * El back solo comprueba el formato; aquí además se avisa si la letra no cuadra.
 */
export function validarDni(dni: string): boolean {
  const limpio = normalizarDni(dni);
  if (!/^\d{8}[A-Z]$/.test(limpio)) {
    return false;
  }
  const numero = Number(limpio.slice(0, 8));
  return LETRAS_DNI[numero % 23] === limpio[8];
}

/** Pasa un código de cupón a mayúsculas y sin espacios alrededor: " otono15 " → "OTONO15". */
export function normalizarCodigoCupon(codigo: string): string {
  return codigo.trim().toUpperCase();
}

/**
 * Comprueba el formato de un código de cupón, igual que @CodigoCupon del back:
 * de 4 a 20 caracteres, letras y números, con guiones sueltos entre medias (CAFE-10 sí, CAFE--10 no).
 */
export function validarCodigoCupon(codigo: string): boolean {
  const limpio = codigo.trim();
  return limpio.length >= 4 && limpio.length <= 20 && /^[A-Za-z0-9]+(-[A-Za-z0-9]+)*$/.test(limpio);
}

/** Comprueba que un email tiene un formato razonable (algo@algo.algo). */
export function validarEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/** Comprueba que la cantidad de una línea está entre 1 y 20 unidades y es entera (RN-04). */
export function validarCantidad(cantidad: number): boolean {
  return Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= 20;
}

/** Comprueba que un precio es mayor que 0 y tiene como mucho 2 decimales. */
export function validarPrecio(precio: number): boolean {
  return (
    Number.isFinite(precio) &&
    precio > 0 &&
    Math.abs(Math.round(precio * 100) - precio * 100) < 1e-9
  );
}
