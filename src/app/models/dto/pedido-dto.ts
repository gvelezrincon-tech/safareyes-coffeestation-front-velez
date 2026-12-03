/** Estados de un pedido (RN-08): PENDIENTE → EN_PREPARACION → LISTO → ENTREGADO, y PENDIENTE → CANCELADO. */
export type EstadoPedido = 'PENDIENTE' | 'EN_PREPARACION' | 'LISTO' | 'ENTREGADO' | 'CANCELADO';

/** Línea de un pedido tal como la envía la API (LineaPedidoResponse). */
export interface LineaPedidoDTO {
  productoId: number;
  producto: string; // nombre del producto
  cantidad: number;
  precioUnitario: number; // precio que se cobró al crear el pedido (RN-03)
}

/**
 * Pedido tal como lo envía la API (PedidoResponse).
 * Endpoints 9 (POST /pedidos), 10 (GET /pedidos/{id}), 11 (GET /pedidos) y 12 (PATCH /pedidos/{id}/estado).
 */
export interface PedidoDTO {
  id: number;
  numeroTurno: number; // empieza en 1 cada día (RN-09)
  fechaHora: string; // fecha y hora ISO, p. ej. "2026-10-03T09:15:00"
  estado: EstadoPedido;
  cliente: string | null; // nombre del cliente; null en pedidos de barra sin cliente
  subtotal: number;
  descuento: number;
  base: number; // total / 1,10 (RN-05)
  iva: number;
  total: number;
  lineas: LineaPedidoDTO[];
}

/** Línea para crear un pedido (LineaPedidoRequest). */
export interface LineaPedidoRequest {
  productoId: number;
  cantidad: number; // entre 1 y 20 (RN-04)
}

/**
 * Datos para crear un pedido: POST /pedidos (PedidoRequest).
 * Entre 1 y 15 líneas (RN-04). El cupón y el DNI de socio son opcionales.
 */
export interface PedidoRequest {
  clienteId?: number;
  lineas: LineaPedidoRequest[];
  codigoCupon?: string; // máx. 20 caracteres
  dniSocio?: string; // 8 números y una letra, p. ej. 12345678Z
}

/** Cuerpo de PATCH /pedidos/{id}/estado (EstadoPedidoRequest). */
export interface EstadoPedidoRequest {
  estado: EstadoPedido;
}
