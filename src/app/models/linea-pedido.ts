import { redondear } from '../utils/precios';
import { LineaPedidoDTO } from './dto/pedido-dto';

/** Línea de un pedido ya creado: producto, cantidad y precio que se cobró (RN-03). */
export class LineaPedido {
  constructor(
    readonly productoId: number,
    readonly producto: string,
    readonly cantidad: number,
    readonly precioUnitario: number,
  ) {}

  /** Crea una LineaPedido a partir de los datos recibidos de la API. */
  static desdeDto(dto: LineaPedidoDTO): LineaPedido {
    return new LineaPedido(dto.productoId, dto.producto, dto.cantidad, dto.precioUnitario);
  }

  /** Importe de la línea: precio unitario × cantidad, redondeado a 2 decimales. */
  get importe(): number {
    return redondear(this.precioUnitario * this.cantidad);
  }
}
