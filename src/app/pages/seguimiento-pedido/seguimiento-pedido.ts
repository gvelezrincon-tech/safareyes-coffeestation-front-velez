import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EstadoPedido } from '../../components/estado-pedido/estado-pedido';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { EstadoPedido as Estado } from '../../models/dto/pedido-dto';
import { Pedido } from '../../models/pedido';
import { formatearFechaHora } from '../../utils/fechas';
import { textoEstado } from '../../utils/pedidos';
import { formatearPrecio } from '../../utils/precios';

/** Seguimiento de un pedido del cliente: número de turno, estado y líneas (endpoint 10). */
@Component({
  imports: [RouterLink, EstadoPedido, EstadoVacio],
  selector: 'app-seguimiento-pedido',
  styleUrl: './seguimiento-pedido.scss',
  templateUrl: './seguimiento-pedido.html',
})
export class SeguimientoPedido {
  private readonly ruta = inject(ActivatedRoute);

  /** id que llega en la URL: /mis-pedidos/:id */
  readonly id = Number(this.ruta.snapshot.paramMap.get('id'));
  readonly pedido = signal<Pedido | null>(null);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  /** Pasos del camino normal del pedido, para pintar el progreso. */
  readonly pasos: Estado[] = ['PENDIENTE', 'EN_PREPARACION', 'LISTO', 'ENTREGADO'];

  protected readonly textoEstado = textoEstado;
  protected readonly formatearFechaHora = formatearFechaHora;
  protected readonly formatearPrecio = formatearPrecio;

  /** true si el pedido ya ha pasado (o está) en ese paso. */
  pasoAlcanzado(paso: Estado): boolean {
    const p = this.pedido();
    return p !== null && this.pasos.indexOf(p.estado) >= this.pasos.indexOf(paso);
  }

  cancelar(): void {
    // siguiente etapa: PedidoService.cambiarEstado(id, 'CANCELADO')
  }
}
