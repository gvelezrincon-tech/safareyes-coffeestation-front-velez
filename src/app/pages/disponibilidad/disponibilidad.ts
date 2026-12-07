import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AvisoError } from '../../components/aviso-error/aviso-error';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { Cargando } from '../../components/cargando/cargando';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { Categoria } from '../../models/categoria';
import { Producto } from '../../models/producto';
import { CategoriaService } from '../../services/categoria-service';
import { ProductoService } from '../../services/producto-service';
import { mensajeDeError } from '../../utils/errores';
import { formatearPrecio } from '../../utils/precios';
import { FOTOS } from '../../utils/fotos';

/**
 * Disponibilidad de productos y categorías (endpoints 5, 7, 8 y 1).
 * El barista marca algo como agotado producto a producto o una categoría entera de golpe.
 */
@Component({
  imports: [AvisoError, CabeceraPagina, Cargando, EstadoVacio],
  selector: 'app-disponibilidad',
  styleUrl: './disponibilidad.scss',
  templateUrl: './disponibilidad.html',
})
export class Disponibilidad implements OnInit {
  private readonly categoriaService = inject(CategoriaService);
  private readonly productoService = inject(ProductoService);

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly categorias = signal<Categoria[]>([]);
  readonly productos = signal<Producto[]>([]);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  /** Error de la última operación con un interruptor (no tapa la página). */
  readonly errorCambio = signal<string | null>(null);
  /** Clave ("p-3" o "c-1") del interruptor que está esperando a la API. */
  readonly cambiando = signal<string | null>(null);

  protected readonly formatearPrecio = formatearPrecio;

  ngOnInit(): void {
    this.cargar();
  }

  /** Pide a la vez las categorías y todos los productos de la carta (hasta 100, en una página). */
  cargar(silencioso = false): void {
    // en silencio (tras un cambio) no se tapa la página con el spinner
    this.cargando.set(!silencioso);
    this.error.set(null);
    forkJoin({
      categorias: this.categoriaService.listar(),
      productos: this.productoService.listar({}, 0, 100),
    }).subscribe({
      next: ({ categorias, productos }) => {
        this.categorias.set(categorias);
        this.productos.set(productos.elementos);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(mensajeDeError(err));
        this.cargando.set(false);
      },
    });
  }

  /**
   * Agota o repone una categoría entera. Como la API cambia también todos sus productos,
   * después se vuelve a cargar la lista para que los interruptores de productos cuadren.
   */
  cambiarCategoria(categoria: Categoria, disponible: boolean, interruptor: HTMLInputElement): void {
    this.cambiando.set('c-' + categoria.id);
    this.errorCambio.set(null);
    this.categoriaService.cambiarDisponibilidad(categoria.id, disponible).subscribe({
      next: () => {
        this.cambiando.set(null);
        this.cargar(true);
      },
      error: (err: HttpErrorResponse) => {
        // el interruptor vuelve a como estaba
        interruptor.checked = categoria.disponible;
        this.cambiando.set(null);
        this.errorCambio.set(
          `No se ha podido cambiar «${categoria.nombre}»: ${mensajeDeError(err)}`,
        );
      },
    });
  }

  /** Marca un producto como disponible o agotado y actualiza solo esa fila. */
  cambiarProducto(producto: Producto, disponible: boolean, interruptor: HTMLInputElement): void {
    this.cambiando.set('p-' + producto.id);
    this.errorCambio.set(null);
    this.productoService.cambiarDisponibilidad(producto.id, disponible).subscribe({
      next: (actualizado) => {
        // se sustituye el producto en el array por el que devuelve la API
        this.productos.update((lista) =>
          lista.map((p) => (p.id === actualizado.id ? actualizado : p)),
        );
        this.cambiando.set(null);
      },
      error: (err: HttpErrorResponse) => {
        interruptor.checked = producto.disponible;
        this.cambiando.set(null);
        this.errorCambio.set(
          `No se ha podido cambiar «${producto.nombre}»: ${mensajeDeError(err)}`,
        );
      },
    });
  }
}
