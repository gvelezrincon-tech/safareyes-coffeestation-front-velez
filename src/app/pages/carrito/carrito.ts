import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { LineaCarrito } from '../../components/linea-carrito/linea-carrito';
import { ValidarCuponResponse } from '../../models/dto/cupon-dto';
import { LineaCarrito as Linea } from '../../models/linea-carrito';
import { FOTOS } from '../../utils/fotos';
import {
  calcularBase,
  calcularIva,
  calcularTotal,
  formatearPrecio,
  redondear,
} from '../../utils/precios';

/**
 * Carrito con cupón (endpoints 14: validar cupón y 9: crear pedido).
 * Lo usan el cliente desde la app y el barista en la barra (este puede indicar el DNI de socio FitZone).
 */
@Component({
  imports: [FormsModule, RouterLink, CabeceraPagina, LineaCarrito, EstadoVacio],
  selector: 'app-carrito',
  styleUrl: './carrito.scss',
  templateUrl: './carrito.html',
})
export class Carrito {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  /** Siguiente etapa: estas líneas vendrán de CarritoService (la clase Carrito guardada en una signal). */
  readonly lineas = signal<Linea[]>([]);
  readonly cupon = signal<ValidarCuponResponse | null>(null);
  readonly enviando = signal(false);
  readonly error = signal<string | null>(null);

  // campos del formulario
  protected codigoCupon = '';
  protected dniSocio = '';

  readonly subtotal = computed(() =>
    redondear(this.lineas().reduce((suma, l) => suma + l.importe, 0)),
  );
  readonly descuento = computed(() => (this.cupon()?.valido ? this.cupon()!.descuento : 0));
  readonly total = computed(() => calcularTotal(this.subtotal(), this.descuento()));
  readonly base = computed(() => calcularBase(this.total()));
  readonly iva = computed(() => calcularIva(this.total()));

  protected readonly formatearPrecio = formatearPrecio;

  cambiarCantidad(linea: Linea, cantidad: number): void {
    // siguiente etapa: CarritoService.cambiarCantidad(linea.producto.id, cantidad)
  }

  quitar(linea: Linea): void {
    // siguiente etapa: CarritoService.quitar(linea.producto.id)
  }

  validarCupon(): void {
    // siguiente etapa: CuponService.validar({ codigo, subtotal })
  }

  hacerPedido(): void {
    // siguiente etapa: PedidoService.crear(carrito.aPedidoRequest(...)) y navegar al seguimiento
  }
}
