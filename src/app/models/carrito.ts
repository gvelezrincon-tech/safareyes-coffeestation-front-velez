import { redondear } from '../utils/precios';
import { LineaPedidoRequest, PedidoRequest } from './dto/pedido-dto';
import { LineaCarrito } from './linea-carrito';
import { Producto } from './producto';

/**
 * Carrito de la compra. Guarda las líneas en un array privado (encapsulación):
 * desde fuera solo se puede modificar con sus métodos, que aplican las reglas de RN-04.
 */
export class Carrito {
  /** Máximo de líneas de un pedido (RN-04). */
  static readonly MAX_LINEAS = 15;
  /** Máximo de unidades por línea (RN-04). */
  static readonly MAX_UNIDADES = 20;

  private _lineas: LineaCarrito[] = [];

  /** Copia de las líneas, para que nadie modifique el array desde fuera. */
  get lineas(): LineaCarrito[] {
    return [...this._lineas];
  }

  /** true si el carrito no tiene nada. */
  get vacio(): boolean {
    return this._lineas.length === 0;
  }

  /** Número total de unidades. */
  get totalUnidades(): number {
    return this._lineas.reduce((suma, l) => suma + l.cantidad, 0);
  }

  /** Suma de los importes de todas las líneas, redondeada a 2 decimales. */
  get subtotal(): number {
    return redondear(this._lineas.reduce((total, l) => total + l.importe, 0));
  }

  /**
   * Añade unidades de un producto. Si ya estaba en el carrito, suma la cantidad a su línea
   * en lugar de crear otra (igual que agrupa el servidor, RN-04).
   * @throws Error si el producto está agotado o se superan los límites de RN-04.
   */
  agregar(producto: Producto, cantidad = 1): void {
    if (producto.agotado) {
      throw new Error(`${producto.nombre} está agotado`);
    }
    const linea = this.buscar(producto.id);
    if (linea) {
      this.comprobarCantidad(linea.cantidad + cantidad);
      linea.cantidad += cantidad;
      return;
    }
    if (this._lineas.length >= Carrito.MAX_LINEAS) {
      throw new Error(`Un pedido no puede tener más de ${Carrito.MAX_LINEAS} productos distintos`);
    }
    this.comprobarCantidad(cantidad);
    this._lineas.push(new LineaCarrito(producto, cantidad));
  }

  /**
   * Cambia la cantidad de un producto del carrito. Con 0 o menos lo quita.
   * @throws Error si la cantidad pasa del máximo por línea.
   */
  cambiarCantidad(productoId: number, cantidad: number): void {
    if (cantidad <= 0) {
      this.quitar(productoId);
      return;
    }
    this.comprobarCantidad(cantidad);
    const linea = this.buscar(productoId);
    if (linea) {
      linea.cantidad = cantidad;
    }
  }

  /** Quita un producto del carrito. */
  quitar(productoId: number): void {
    this._lineas = this._lineas.filter((l) => l.producto.id !== productoId);
  }

  /** Deja el carrito vacío. */
  vaciar(): void {
    this._lineas = [];
  }

  /** Busca la línea de un producto, o undefined si no está en el carrito. */
  buscar(productoId: number): LineaCarrito | undefined {
    return this._lineas.find((l) => l.producto.id === productoId);
  }

  /** Prepara el cuerpo de POST /pedidos a partir del carrito. */
  aPedidoRequest(
    opciones: { clienteId?: number; codigoCupon?: string; dniSocio?: string } = {},
  ): PedidoRequest {
    const lineas: LineaPedidoRequest[] = this._lineas.map((l) => ({
      productoId: l.producto.id,
      cantidad: l.cantidad,
    }));
    return { ...opciones, lineas };
  }

  /** Lanza un error si la cantidad no está entre 1 y MAX_UNIDADES. */
  private comprobarCantidad(cantidad: number): void {
    if (cantidad < 1 || cantidad > Carrito.MAX_UNIDADES) {
      throw new Error(
        `La cantidad de cada producto tiene que estar entre 1 y ${Carrito.MAX_UNIDADES}`,
      );
    }
  }
}
