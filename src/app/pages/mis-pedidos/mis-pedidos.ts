import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EstadoPedido } from '../../components/estado-pedido/estado-pedido';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { Paginador } from '../../components/paginador/paginador';
import { Pedido } from '../../models/pedido';
import { PedidoService } from '../../services/pedido-service';
import { mensajeDeError } from '../../utils/errores';
import { formatearFechaHora } from '../../utils/fechas';
import { formatearPrecio } from '../../utils/precios';
import { FOTOS } from '../../utils/fotos';
import { AvisoError } from '../../components/aviso-error/aviso-error';
import { Cargando } from '../../components/cargando/cargando';

/**
 * Pedidos del cliente conectado, paginados (endpoint 11).
 * Cuando haya inicio de sesión la API solo le devolverá los suyos.
 */
@Component({
  imports: [AvisoError, Cargando, RouterLink, CabeceraPagina, EstadoPedido, EstadoVacio, Paginador],
  selector: 'app-mis-pedidos',
  styleUrl: './mis-pedidos.scss',
  templateUrl: './mis-pedidos.html',
})
export class MisPedidos implements OnInit {
  private readonly pedidoService = inject(PedidoService);

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly pedidos = signal<Pedido[]>([]);
  readonly pagina = signal(0);
  readonly totalPaginas = signal(0);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  protected readonly formatearFechaHora = formatearFechaHora;
  protected readonly formatearPrecio = formatearPrecio;

  ngOnInit(): void {
    this.cargar();
  }

  /** Pide a la API la página actual de pedidos. */
  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.pedidoService.listar({}, this.pagina()).subscribe({
      next: (pagina) => {
        this.pedidos.set(pagina.elementos);
        this.totalPaginas.set(pagina.totalPaginas);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(mensajeDeError(err));
        this.cargando.set(false);
      },
    });
  }

  cambiarPagina(pagina: number): void {
    this.pagina.set(pagina);
    this.cargar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
