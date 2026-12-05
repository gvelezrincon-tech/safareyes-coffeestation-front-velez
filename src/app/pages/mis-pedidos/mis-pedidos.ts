import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EstadoPedido } from '../../components/estado-pedido/estado-pedido';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { Paginador } from '../../components/paginador/paginador';
import { Pedido } from '../../models/pedido';
import { formatearFechaHora } from '../../utils/fechas';
import { formatearPrecio } from '../../utils/precios';
import { FOTOS } from '../../utils/fotos';

/** Pedidos del cliente conectado, paginados (endpoint 11: la API solo le devuelve los suyos). */
@Component({
  imports: [RouterLink, CabeceraPagina, EstadoPedido, EstadoVacio, Paginador],
  selector: 'app-mis-pedidos',
  styleUrl: './mis-pedidos.scss',
  templateUrl: './mis-pedidos.html',
})
export class MisPedidos {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly pedidos = signal<Pedido[]>([]);
  readonly pagina = signal(0);
  readonly totalPaginas = signal(0);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  protected readonly formatearFechaHora = formatearFechaHora;
  protected readonly formatearPrecio = formatearPrecio;

  cambiarPagina(pagina: number): void {
    this.pagina.set(pagina);
    // siguiente etapa: PedidoService.listar(pagina)
  }
}
