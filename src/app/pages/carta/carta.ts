import { Component, signal } from '@angular/core';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { FiltrosCarta } from '../../components/filtros-carta/filtros-carta';
import { Paginador } from '../../components/paginador/paginador';
import { TarjetaProducto } from '../../components/tarjeta-producto/tarjeta-producto';
import { Categoria } from '../../models/categoria';
import { FiltrosCarta as Filtros, OpcionAlergeno } from '../../models/filtros-carta';
import { Producto } from '../../models/producto';
import { FOTOS } from '../../utils/fotos';

/**
 * Carta con filtros y paginación (endpoints 1 y 7).
 * De momento sin datos: en la etapa de la API, ProductoService y CategoriaService rellenarán estas signals.
 */
@Component({
  imports: [CabeceraPagina, FiltrosCarta, TarjetaProducto, Paginador, EstadoVacio],
  selector: 'app-carta',
  styleUrl: './carta.scss',
  templateUrl: './carta.html',
})
export class Carta {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly productos = signal<Producto[]>([]);
  readonly categorias = signal<Categoria[]>([]);
  readonly alergenos = signal<OpcionAlergeno[]>([]);
  readonly filtros = signal<Filtros>({});
  readonly pagina = signal(0);
  readonly totalPaginas = signal(0);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  /** Guarda los filtros elegidos y vuelve a la primera página. */
  aplicarFiltros(filtros: Filtros): void {
    this.filtros.set(filtros);
    this.pagina.set(0);
    // siguiente etapa: pedir a ProductoService la página con estos filtros
  }

  cambiarPagina(pagina: number): void {
    this.pagina.set(pagina);
    // siguiente etapa: pedir a ProductoService esa página
  }

  anadirAlCarrito(producto: Producto): void {
    // siguiente etapa: CarritoService.agregar(producto)
    console.log('Añadir al carrito:', producto.nombre);
  }
}
