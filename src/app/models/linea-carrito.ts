import { redondear } from '../utils/precios';
import { Producto } from './producto';

/** Línea del carrito: un producto y cuántas unidades se quieren. */
export class LineaCarrito {
  constructor(
    readonly producto: Producto,
    public cantidad: number,
  ) {}

  /** Importe de la línea: precio × cantidad, redondeado a 2 decimales. */
  get importe(): number {
    return redondear(this.producto.precio * this.cantidad);
  }
}
