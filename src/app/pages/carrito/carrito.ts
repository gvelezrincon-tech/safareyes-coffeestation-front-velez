import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { LineaCarrito } from '../../components/linea-carrito/linea-carrito';
import { ValidarCuponResponse } from '../../models/dto/cupon-dto';
import { LineaCarrito as Linea } from '../../models/linea-carrito';
import { AuthService } from '../../services/auth-service';
import { CarritoService } from '../../services/carrito-service';
import { CuponService } from '../../services/cupon-service';
import { PedidoService } from '../../services/pedido-service';
import { erroresDeCampos, mensajeDeError } from '../../utils/errores';
import { FOTOS } from '../../utils/fotos';
import {
  calcularBase,
  calcularIva,
  calcularTotal,
  formatearPrecio,
  mejorDescuento,
} from '../../utils/precios';
import { normalizarCodigoCupon, normalizarDni, validarDni } from '../../utils/validaciones';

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
  private readonly carrito = inject(CarritoService);
  private readonly cuponService = inject(CuponService);
  private readonly pedidoService = inject(PedidoService);
  private readonly router = inject(Router);

  /** El barista toma pedidos en barra: es el único que ve el campo del DNI de socio. */
  protected readonly esBarista = inject(AuthService).tieneRol('BARISTA');

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  /** Líneas del carrito (vienen del servicio, que las guarda en localStorage). */
  readonly lineas = this.carrito.lineas;
  readonly subtotal = this.carrito.subtotal;

  /** Respuesta de la API al validar el cupón escrito. */
  readonly cupon = signal<ValidarCuponResponse | null>(null);
  readonly validandoCupon = signal(false);
  readonly enviando = signal(false);
  readonly error = signal<string | null>(null);
  /** Error de una regla del carrito (p. ej. más de 20 unidades). */
  readonly errorLinea = signal<string | null>(null);

  // campos del formulario
  protected codigoCupon = '';
  protected readonly dniSocio = signal('');

  /** true si se ha escrito un DNI y es correcto (formato y letra). */
  readonly dniValido = computed(() => validarDni(this.dniSocio()));
  /** true si hay un DNI escrito pero está mal. */
  readonly dniIncorrecto = computed(() => this.dniSocio().trim() !== '' && !this.dniValido());

  /** Descuento orientativo: el mayor entre el del cupón y el 10 % de socio (no se acumulan). */
  readonly descuento = computed(() =>
    mejorDescuento(
      this.subtotal(),
      this.cupon()?.valido ? this.cupon()!.descuento : 0,
      this.dniValido(),
    ),
  );
  readonly total = computed(() => calcularTotal(this.subtotal(), this.descuento()));
  readonly base = computed(() => calcularBase(this.total()));
  readonly iva = computed(() => calcularIva(this.total()));

  protected readonly formatearPrecio = formatearPrecio;

  cambiarCantidad(linea: Linea, cantidad: number): void {
    this.errorLinea.set(this.carrito.cambiarCantidad(linea.producto.id, cantidad));
    this.revalidarCupon();
  }

  quitar(linea: Linea): void {
    this.carrito.quitar(linea.producto.id);
    this.errorLinea.set(null);
    this.revalidarCupon();
  }

  /** Pregunta a la API si el cupón vale para el subtotal actual y cuánto descuenta. */
  validarCupon(): void {
    const codigo = normalizarCodigoCupon(this.codigoCupon);
    if (!codigo) {
      this.cupon.set(null);
      return;
    }
    this.validandoCupon.set(true);
    this.cuponService.validar({ codigo, subtotal: this.subtotal() }).subscribe({
      next: (respuesta) => {
        this.cupon.set(respuesta);
        this.validandoCupon.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.cupon.set({ valido: false, mensaje: mensajeDeError(err), descuento: 0 });
        this.validandoCupon.set(false);
      },
    });
  }

  /** Si había un cupón aplicado y cambia el carrito, el descuento se vuelve a calcular. */
  private revalidarCupon(): void {
    if (this.cupon() && this.lineas().length > 0) {
      this.validarCupon();
    }
  }

  /**
   * Envía el pedido a la API. Si va bien, vacía el carrito y lleva al seguimiento del turno
   * (o al tablero si lo ha tomado el barista);
   * si no, muestra el motivo (producto agotado, cupón no válido…) y el carrito se queda como estaba.
   */
  hacerPedido(): void {
    if (this.dniIncorrecto()) {
      this.error.set('Revisa el DNI de socio: tiene que tener 8 números y la letra correcta.');
      return;
    }
    const codigo = normalizarCodigoCupon(this.codigoCupon);
    const datos = this.carrito.aPedidoRequest({
      codigoCupon: this.cupon()?.valido ? codigo : undefined,
      dniSocio: this.dniValido() ? normalizarDni(this.dniSocio()) : undefined,
    });

    this.enviando.set(true);
    this.error.set(null);
    this.pedidoService.crear(datos).subscribe({
      next: (pedido) => {
        this.carrito.vaciar();
        this.enviando.set(false);
        this.router.navigate(this.esBarista ? ['/barra'] : ['/mis-pedidos', pedido.id]);
      },
      error: (err: HttpErrorResponse) => {
        // en los 400 se juntan los mensajes de cada campo para que se vea qué falla
        const campos = Object.values(erroresDeCampos(err));
        this.error.set(campos.length ? campos.join('. ') : mensajeDeError(err));
        this.enviando.set(false);
      },
    });
  }
}
