import { EstadoPedido } from '../models/dto/pedido-dto';
import { Pedido } from '../models/pedido';

/** Estados en el orden en que se muestran en el tablero de barra. */
export const ESTADOS_PEDIDO: EstadoPedido[] = [
  'PENDIENTE',
  'EN_PREPARACION',
  'LISTO',
  'ENTREGADO',
  'CANCELADO',
];

/** Texto de cada estado para mostrarlo al usuario. */
export function textoEstado(estado: EstadoPedido): string {
  const textos: Record<EstadoPedido, string> = {
    PENDIENTE: 'Pendiente',
    EN_PREPARACION: 'En preparación',
    LISTO: 'Listo para recoger',
    ENTREGADO: 'Entregado',
    CANCELADO: 'Cancelado',
  };
  return textos[estado];
}

/** Ordena los pedidos por número de turno (el más antiguo primero), sin modificar el original. */
export function ordenarPorTurno(pedidos: Pedido[]): Pedido[] {
  return [...pedidos].sort((a, b) => a.numeroTurno - b.numeroTurno);
}

/**
 * Agrupa los pedidos por estado, cada grupo ordenado por turno.
 * Es lo que pinta el tablero de barra: una columna por estado.
 */
export function agruparPorEstado(pedidos: Pedido[]): Record<EstadoPedido, Pedido[]> {
  const grupos = Object.fromEntries(ESTADOS_PEDIDO.map((e) => [e, [] as Pedido[]])) as Record<
    EstadoPedido,
    Pedido[]
  >;
  ordenarPorTurno(pedidos).forEach((p) => grupos[p.estado].push(p));
  return grupos;
}

/** Cuántos pedidos hay en cada estado: { PENDIENTE: 3, LISTO: 1, ... }. */
export function contarPorEstado(pedidos: Pedido[]): Record<EstadoPedido, number> {
  const grupos = agruparPorEstado(pedidos);
  return Object.fromEntries(ESTADOS_PEDIDO.map((e) => [e, grupos[e].length])) as Record<
    EstadoPedido,
    number
  >;
}

/** Pedidos que todavía están en marcha (ni entregados ni cancelados). */
export function pedidosActivos(pedidos: Pedido[]): Pedido[] {
  return pedidos.filter((p) => !p.terminado);
}
