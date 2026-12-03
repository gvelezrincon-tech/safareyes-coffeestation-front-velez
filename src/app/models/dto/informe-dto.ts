/** Ventas de una hora dentro del informe del día (VentasDiaResponse.VentasHora). */
export interface VentasHoraDTO {
  hora: number; // 0-23
  pedidos: number;
  total: number;
}

/**
 * Informe de ventas de un día: GET /informes/ventas-dia?fecha=yyyy-MM-dd (VentasDiaResponse).
 * Endpoint 15. Solo cuenta pedidos ENTREGADO (RN-10).
 */
export interface VentasDiaDTO {
  fecha: string; // yyyy-MM-dd
  numeroPedidos: number;
  total: number;
  base: number;
  iva: number;
  porHora: VentasHoraDTO[];
}

/**
 * Una fila del ranking: GET /informes/productos-top?desde=&hasta=&limite= (ProductoTopDto).
 * Endpoint 16.
 */
export interface ProductoTopDTO {
  posicion: number;
  productoId: number;
  producto: string; // nombre del producto
  unidadesVendidas: number;
  importe: number;
}
