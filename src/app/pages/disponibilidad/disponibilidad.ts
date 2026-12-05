import { Component, signal } from '@angular/core';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { Categoria } from '../../models/categoria';
import { Producto } from '../../models/producto';
import { formatearPrecio } from '../../utils/precios';
import { FOTOS } from '../../utils/fotos';

/**
 * Disponibilidad de productos y categorías (endpoints 5, 7, 8 y 1).
 * El barista marca algo como agotado producto a producto o una categoría entera de golpe.
 */
@Component({
  imports: [CabeceraPagina, EstadoVacio],
  selector: 'app-disponibilidad',
  styleUrl: './disponibilidad.scss',
  templateUrl: './disponibilidad.html',
})
export class Disponibilidad {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly categorias = signal<Categoria[]>([]);
  readonly productos = signal<Producto[]>([]);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  protected readonly formatearPrecio = formatearPrecio;

  cambiarCategoria(categoria: Categoria, disponible: boolean): void {
    // siguiente etapa: CategoriaService.cambiarDisponibilidad(categoria.id, disponible)
  }

  cambiarProducto(producto: Producto, disponible: boolean): void {
    // siguiente etapa: ProductoService.cambiarDisponibilidad(producto.id, disponible)
  }
}
