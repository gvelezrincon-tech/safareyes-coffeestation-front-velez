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

  darDeBaja(producto: Producto): void {
    // siguiente etapa: confirmar y ProductoService.darDeBaja(producto.id)
  }
}
