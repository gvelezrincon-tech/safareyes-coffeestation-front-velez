import { computed, Injectable, signal } from '@angular/core';
import { Carrito } from '../models/carrito';
import { PedidoRequest } from '../models/dto/pedido-dto';
import { ProductoDTO } from '../models/dto/producto-dto';
import { LineaCarrito } from '../models/linea-carrito';
import { Producto } from '../models/producto';

/** Forma en la que se guarda cada línea en localStorage (JSON). */
interface LineaGuardada {
  producto: ProductoDTO;
  cantidad: number;
}

/**
 * Carrito de la aplicación, compartido por todas las páginas (carta, detalle, carrito y cabecera).
 * Envuelve un objeto Carrito (que aplica las reglas de RN-04) y lo guarda en localStorage
 * para que no se pierda al recargar la página.
 */
@Injectable({ providedIn: 'root' })
export class CarritoService {
  private static readonly CLAVE = 'coffeestation.carrito';

  private readonly carrito = new Carrito();
  /**
   * El objeto Carrito cambia por dentro y Angular no se entera; esta signal se incrementa
   * en cada cambio para que las computed de abajo se vuelvan a calcular.
   */
  private readonly version = signal(0);

  readonly lineas = computed<LineaCarrito[]>(() => {
    this.version();
    // copias nuevas de cada línea: así los componentes que las reciben por input() ven el cambio
    return this.carrito.lineas.map((l) => new LineaCarrito(l.producto, l.cantidad));
  });
  readonly totalUnidades = computed(() => {
    this.version();
    return this.carrito.totalUnidades;
  });
  readonly subtotal = computed(() => {
    this.version();
    return this.carrito.subtotal;
  });

  constructor() {
    this.restaurar();
  }

  /**
   * Añade unidades de un producto.
   * @returns null si ha ido bien, o el mensaje de error de la regla que no se cumple.
   */
  agregar(producto: Producto, cantidad = 1): string | null {
    return this.modificar(() => this.carrito.agregar(producto, cantidad));
  }

  /** Cambia la cantidad de una línea (con 0 la quita). Devuelve el error, si lo hay. */
  cambiarCantidad(productoId: number, cantidad: number): string | null {
    return this.modificar(() => this.carrito.cambiarCantidad(productoId, cantidad));
  }

  /** Quita un producto del carrito. */
  quitar(productoId: number): void {
    this.modificar(() => this.carrito.quitar(productoId));
  }

  /** Vacía el carrito (después de hacer el pedido). */
  vaciar(): void {
    this.modificar(() => this.carrito.vaciar());
  }

  /** Cuerpo de POST /pedidos con las líneas del carrito. */
  aPedidoRequest(opciones: { codigoCupon?: string; dniSocio?: string } = {}): PedidoRequest {
    return this.carrito.aPedidoRequest(opciones);
  }

  /** Ejecuta un cambio en el carrito, avisa a las signals y lo guarda. Captura los errores de RN-04. */
  private modificar(cambio: () => void): string | null {
    try {
      cambio();
    } catch (e) {
      return (e as Error).message;
    }
    this.version.update((v) => v + 1);
    this.guardar();
    return null;
  }

  /** Guarda las líneas en localStorage como JSON. */
  private guardar(): void {
    const datos: LineaGuardada[] = this.carrito.lineas.map((l) => ({
      producto: {
        id: l.producto.id,
        nombre: l.producto.nombre,
        descripcion: l.producto.descripcion,
        precio: l.producto.precio,
        disponible: l.producto.disponible,
        categoria: l.producto.categoria,
        alergenos: l.producto.alergenos,
      },
      cantidad: l.cantidad,
    }));
    localStorage.setItem(CarritoService.CLAVE, JSON.stringify(datos));
  }

  /** Recupera el carrito guardado. Si el JSON está roto, empieza con el carrito vacío. */
  private restaurar(): void {
    try {
      const datos = JSON.parse(
        localStorage.getItem(CarritoService.CLAVE) ?? '[]',
      ) as LineaGuardada[];
      datos.forEach((l) => this.carrito.agregar(Producto.desdeDto(l.producto), l.cantidad));
    } catch {
      this.carrito.vaciar();
      localStorage.removeItem(CarritoService.CLAVE);
    }
    this.version.update((v) => v + 1);
  }
}
