import { minutosTranscurridos } from '../utils/fechas';
import { EstadoPedido, PedidoDTO } from './dto/pedido-dto';
import { LineaPedido } from './linea-pedido';

/** Pedido de CoffeeStation, con su ciclo de estados (RN-08). */
export class Pedido {
  /** Estados a los que se puede pasar desde cada estado (RN-08). */
  private static readonly TRANSICIONES: Record<EstadoPedido, EstadoPedido[]> = {
    PENDIENTE: ['EN_PREPARACION', 'CANCELADO'],
    EN_PREPARACION: ['LISTO'],
    LISTO: ['ENTREGADO'],
    ENTREGADO: [],
    CANCELADO: [],
  };

  constructor(
    readonly id: number,
    readonly numeroTurno: number,
    readonly fechaHora: Date,
    public estado: EstadoPedido,
    readonly cliente: string | null,
    readonly subtotal: number,
    readonly descuento: number,
    readonly base: number,
    readonly iva: number,
    readonly total: number,
    readonly lineas: LineaPedido[],
  ) {}

  /** Crea un Pedido (con sus líneas) a partir de los datos recibidos de la API. */
  static desdeDto(dto: PedidoDTO): Pedido {
    return new Pedido(
      dto.id,
      dto.numeroTurno,
      new Date(dto.fechaHora),
      dto.estado,
      dto.cliente,
      dto.subtotal,
      dto.descuento,
      dto.base,
      dto.iva,
      dto.total,
      dto.lineas.map((l) => LineaPedido.desdeDto(l)),
    );
  }

  /** Comprueba si el pedido puede pasar al estado indicado (RN-08). */
  puedeCambiarA(nuevo: EstadoPedido): boolean {
    return Pedido.TRANSICIONES[this.estado].includes(nuevo);
  }

  /**
   * Siguiente estado del camino normal (PENDIENTE → EN_PREPARACION → LISTO → ENTREGADO),
   * o null si el pedido ya está terminado. Es el que usará el botón del tablero de barra.
   */
  get siguienteEstado(): EstadoPedido | null {
    return Pedido.TRANSICIONES[this.estado].find((e) => e !== 'CANCELADO') ?? null;
  }

  /** Solo se puede cancelar mientras está pendiente. */
  get cancelable(): boolean {
    return this.puedeCambiarA('CANCELADO');
  }

  /** true si está ENTREGADO o CANCELADO: ya no cambia de estado. */
  get terminado(): boolean {
    return Pedido.TRANSICIONES[this.estado].length === 0;
  }

  /** true si se le aplicó algún descuento (cupón o socio FitZone). */
  get tieneDescuento(): boolean {
    return this.descuento > 0;
  }

  /** Número total de unidades del pedido. */
  get totalUnidades(): number {
    return this.lineas.reduce((suma, l) => suma + l.cantidad, 0);
  }

  /** Minutos que han pasado desde que se hizo el pedido (útil en el tablero de barra). */
  minutosDesde(ahora: Date = new Date()): number {
    return minutosTranscurridos(this.fechaHora, ahora);
  }
}
