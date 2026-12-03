import { redondear } from '../utils/precios';
import { VentasDiaDTO, VentasHoraDTO } from './dto/informe-dto';

/** Ventas de una hora del día. */
export class VentasHora {
  constructor(
    readonly hora: number,
    readonly pedidos: number,
    readonly total: number,
  ) {}

  static desdeDto(dto: VentasHoraDTO): VentasHora {
    return new VentasHora(dto.hora, dto.pedidos, dto.total);
  }

  /** Franja horaria en texto, p. ej. "08:00 - 09:00". */
  get franja(): string {
    const dosCifras = (h: number) => String(h).padStart(2, '0');
    return `${dosCifras(this.hora)}:00 - ${dosCifras(this.hora + 1)}:00`;
  }
}

/** Informe de ventas de un día (solo pedidos ENTREGADO, RN-10). */
export class VentasDia {
  constructor(
    readonly fecha: string, // yyyy-MM-dd
    readonly numeroPedidos: number,
    readonly total: number,
    readonly base: number,
    readonly iva: number,
    readonly porHora: VentasHora[],
  ) {}

  /** Crea el informe (con su desglose por horas) a partir de los datos de la API. */
  static desdeDto(dto: VentasDiaDTO): VentasDia {
    return new VentasDia(
      dto.fecha,
      dto.numeroPedidos,
      dto.total,
      dto.base,
      dto.iva,
      dto.porHora.map((h) => VentasHora.desdeDto(h)),
    );
  }

  /** true si ese día no se vendió nada. */
  get sinVentas(): boolean {
    return this.numeroPedidos === 0;
  }

  /** Importe medio por pedido, redondeado a 2 decimales (0 si no hubo ventas). */
  get ticketMedio(): number {
    return this.sinVentas ? 0 : redondear(this.total / this.numeroPedidos);
  }

  /** Hora con más facturación del día, o null si no hubo ventas. */
  get horaPunta(): VentasHora | null {
    if (this.porHora.length === 0) {
      return null;
    }
    return this.porHora.reduce((mejor, h) => (h.total > mejor.total ? h : mejor));
  }
}
