import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArteProducto } from '../../components/arte-producto/arte-producto';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { Paginador } from '../../components/paginador/paginador';
import { Producto } from '../../models/producto';
import { formatearPrecio } from '../../utils/precios';
import { FOTOS } from '../../utils/fotos';

/** Gestión de la carta: listado de productos con acceso a editar y dar de baja (endpoints 1 y 6). */
@Component({
  imports: [FormsModule, RouterLink, ArteProducto, CabeceraPagina, EstadoVacio, Paginador],
  selector: 'app-gestion-carta',
  styleUrl: './gestion-carta.scss',
  templateUrl: './gestion-carta.html',
})
export class GestionCarta {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly productos = signal<Producto[]>([]);
  readonly pagina = signal(0);
  readonly totalPaginas = signal(0);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  protected texto = '';
  protected readonly formatearPrecio = formatearPrecio;

  buscar(): void {
    this.pagina.set(0);
    // siguiente etapa: ProductoService.listar({ texto }, pagina)
  }

  cambiarPagina(pagina: number): void {
    this.pagina.set(pagina);
  }

  darDeBaja(producto: Producto): void {
    // siguiente etapa: confirmar y ProductoService.darDeBaja(producto.id)
  }
}
