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

  protected readonly formatearPrecio = formatearPrecio;

  ngOnInit(): void {
    this.cargar();
  }

  /** Pide a la vez las categorías y todos los productos de la carta (hasta 100, en una página). */
  cargar(): void {
    this.cargando.set(true);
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

  cambiarCategoria(categoria: Categoria, disponible: boolean): void {
    // siguiente etapa: CategoriaService.cambiarDisponibilidad(categoria.id, disponible)
  }

  cambiarProducto(producto: Producto, disponible: boolean): void {
    // siguiente etapa: ProductoService.cambiarDisponibilidad(producto.id, disponible)
  }
}
