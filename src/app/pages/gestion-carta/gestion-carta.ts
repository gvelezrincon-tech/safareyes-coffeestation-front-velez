import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArteProducto } from '../../components/arte-producto/arte-producto';
import { AvisoError } from '../../components/aviso-error/aviso-error';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { Cargando } from '../../components/cargando/cargando';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { Paginador } from '../../components/paginador/paginador';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto-service';
import { mensajeDeError } from '../../utils/errores';
import { formatearPrecio } from '../../utils/precios';
import { FOTOS } from '../../utils/fotos';

/** Gestión de la carta: listado de productos con acceso a editar y dar de baja (endpoints 1 y 6). */
@Component({
  imports: [
    FormsModule,
    RouterLink,
    ArteProducto,
    AvisoError,
    CabeceraPagina,
    Cargando,
    EstadoVacio,
    Paginador,
  ],
  selector: 'app-gestion-carta',
  styleUrl: './gestion-carta.scss',
  templateUrl: './gestion-carta.html',
})
export class GestionCarta implements OnInit {
  private readonly productoService = inject(ProductoService);

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly productos = signal<Producto[]>([]);
  readonly pagina = signal(0);
  readonly totalPaginas = signal(0);
  readonly totalProductos = signal(0);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  /** Mensaje tras dar de baja un producto (bien o mal). */
  readonly aviso = signal<{ tipo: 'success' | 'danger'; texto: string } | null>(null);
  /** id del producto que se está dando de baja, para desactivar su botón. */
  readonly bajando = signal<number | null>(null);

  protected texto = '';
  /** Texto de la última búsqueda hecha (el del cuadro puede haber cambiado sin buscar). */
  protected readonly buscado = signal('');
  protected readonly formatearPrecio = formatearPrecio;

  private peticion?: Subscription;

  ngOnInit(): void {
    this.cargar();
  }

  /** Pide a la API la página actual de productos, filtrando por el texto buscado. */
  cargar(): void {
    this.peticion?.unsubscribe();
    this.cargando.set(true);
    this.error.set(null);
    this.peticion = this.productoService
      .listar({ texto: this.buscado() }, this.pagina(), 10)
      .subscribe({
        next: (pagina) => {
          this.productos.set(pagina.elementos);
          this.totalPaginas.set(pagina.totalPaginas);
          this.totalProductos.set(pagina.totalElementos);
          this.cargando.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.error.set(mensajeDeError(err));
          this.cargando.set(false);
        },
      });
  }

  buscar(): void {
    this.buscado.set(this.texto.trim());
    this.pagina.set(0);
    this.cargar();
  }

  cambiarPagina(pagina: number): void {
    this.pagina.set(pagina);
    this.cargar();
  }

  /**
   * Da de baja un producto tras pedir confirmación. Es una baja lógica:
   * sigue en la base de datos (para los pedidos antiguos) pero deja de salir en la carta.
   */
  darDeBaja(producto: Producto): void {
    if (!confirm(`¿Dar de baja «${producto.nombre}»? Dejará de salir en la carta.`)) {
      return;
    }
    this.bajando.set(producto.id);
    this.aviso.set(null);
    this.productoService.darDeBaja(producto.id).subscribe({
      next: () => {
        this.bajando.set(null);
        this.aviso.set({ tipo: 'success', texto: `«${producto.nombre}» se ha dado de baja.` });
        // si era el último de la página, se vuelve a la anterior
        if (this.productos().length === 1 && this.pagina() > 0) {
          this.pagina.update((p) => p - 1);
        }
        this.cargar();
      },
      error: (err: HttpErrorResponse) => {
        this.bajando.set(null);
        this.aviso.set({ tipo: 'danger', texto: mensajeDeError(err) });
      },
    });
  }
}
