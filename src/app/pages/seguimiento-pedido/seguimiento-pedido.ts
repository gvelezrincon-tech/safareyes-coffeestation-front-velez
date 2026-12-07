import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AvisoError } from '../../components/aviso-error/aviso-error';
import { Cargando } from '../../components/cargando/cargando';
import { EstadoPedido } from '../../components/estado-pedido/estado-pedido';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { EstadoPedido as Estado } from '../../models/dto/pedido-dto';
import { Pedido } from '../../models/pedido';
import { PedidoService } from '../../services/pedido-service';
import { mensajeDeError } from '../../utils/errores';
import { formatearFechaHora } from '../../utils/fechas';
import { textoEstado } from '../../utils/pedidos';
import { formatearPrecio } from '../../utils/precios';

/** Seguimiento de un pedido del cliente: número de turno, estado y líneas (endpoint 10). */
@Component({
  imports: [RouterLink, AvisoError, Cargando, EstadoPedido, EstadoVacio],
  selector: 'app-seguimiento-pedido',
  styleUrl: './seguimiento-pedido.scss',
  templateUrl: './seguimiento-pedido.html',
})
export class SeguimientoPedido implements OnInit {
  private readonly ruta = inject(ActivatedRoute);
  private readonly pedidoService = inject(PedidoService);

  /** id que llega en la URL: /mis-pedidos/:id */
  readonly id = Number(this.ruta.snapshot.paramMap.get('id'));
  /** El pedido, o null si no existe (404) o todavía no ha llegado. */
  readonly pedido = signal<Pedido | null>(null);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  readonly cancelando = signal(false);
  readonly errorCancelar = signal<string | null>(null);

  /** Pasos del camino normal del pedido, para pintar el progreso. */
  readonly pasos: Estado[] = ['PENDIENTE', 'EN_PREPARACION', 'LISTO', 'ENTREGADO'];

  protected readonly textoEstado = textoEstado;
  protected readonly formatearFechaHora = formatearFechaHora;
  protected readonly formatearPrecio = formatearPrecio;

  ngOnInit(): void {
    this.cargar();
  }

  /** Pide el pedido a la API. Un 404 se muestra como "no existe", no como error de conexión. */
  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.pedidoService.obtener(this.id).subscribe({
      next: (pedido) => {
        this.pedido.set(pedido);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.pedido.set(null);
        if (err.status !== 404) {
          this.error.set(mensajeDeError(err));
        }
        this.cargando.set(false);
      },
    });
  }

  /** true si el pedido ya ha pasado (o está) en ese paso. */
  pasoAlcanzado(paso: Estado): boolean {
    const p = this.pedido();
    return p !== null && this.pasos.indexOf(p.estado) >= this.pasos.indexOf(paso);
  }

  /** Cancela el pedido (solo se puede mientras está pendiente) y muestra el nuevo estado. */
  cancelar(): void {
    const pedido = this.pedido();
    if (!pedido || !confirm('¿Seguro que quieres cancelar el pedido?')) {
      return;
    }
    this.cancelando.set(true);
    this.errorCancelar.set(null);
    this.pedidoService.cambiarEstado(pedido.id, 'CANCELADO').subscribe({
      next: (actualizado) => {
        this.pedido.set(actualizado);
        this.cancelando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errorCancelar.set(mensajeDeError(err));
        this.cancelando.set(false);
      },
    });
  }
}
