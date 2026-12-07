import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AvisoError } from '../../components/aviso-error/aviso-error';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { COLOR_ESTADO, EstadoPedido } from '../../components/estado-pedido/estado-pedido';
import { TarjetaPedido } from '../../components/tarjeta-pedido/tarjeta-pedido';
import { EstadoPedido as Estado } from '../../models/dto/pedido-dto';
import { Pedido } from '../../models/pedido';
import { PedidoService } from '../../services/pedido-service';
import { mensajeDeError } from '../../utils/errores';
import { fechaIso, formatearFecha, formatearHora } from '../../utils/fechas';
import { agruparPorEstado } from '../../utils/pedidos';
import { FOTOS } from '../../utils/fotos';

/**
 * Tablero de barra: los pedidos del día en columnas por estado (endpoints 11 y 12).
 * Por defecto muestra los de hoy; se puede elegir otro día para consultarlo.
 */
@Component({
  imports: [FormsModule, RouterLink, AvisoError, CabeceraPagina, EstadoPedido, TarjetaPedido],
  selector: 'app-tablero-barra',
  styleUrl: './tablero-barra.scss',
  templateUrl: './tablero-barra.html',
})
export class TableroBarra implements OnInit {
  private readonly pedidoService = inject(PedidoService);

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  /** Día que se muestra (yyyy-MM-dd); empieza en hoy. */
  readonly fecha = signal(fechaIso());
  readonly pedidos = signal<Pedido[]>([]);
  readonly ultimaActualizacion = signal<Date | null>(null);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  /** Error al cambiar el estado de un pedido (no tapa el tablero). */
  readonly errorCambio = signal<string | null>(null);
  /** ids de los pedidos que están esperando a la API. */
  readonly cambiando = signal<number[]>([]);

  /** Columnas del tablero: solo los estados en los que hay trabajo que hacer. */
  readonly columnas: Estado[] = ['PENDIENTE', 'EN_PREPARACION', 'LISTO'];

  /** Pedidos agrupados por estado y ordenados por turno (se recalcula solo al cambiar los pedidos). */
  readonly grupos = computed(() => agruparPorEstado(this.pedidos()));

  /** true si se está viendo el día de hoy. */
  readonly esHoy = computed(() => this.fecha() === fechaIso());

  /** El día elegido en formato legible (la hora evita que se desplace por la zona horaria). */
  readonly fechaLegible = computed(() => formatearFecha(new Date(`${this.fecha()}T00:00`)));

  protected readonly formatearHora = formatearHora;

  /** Color de la columna de cada estado. */
  color(estado: Estado): string {
    return COLOR_ESTADO[estado];
  }

  /** Pasa el pedido al siguiente estado: PENDIENTE → EN_PREPARACION → LISTO → ENTREGADO. */
  avanzar(pedido: Pedido): void {
    if (pedido.siguienteEstado) {
      this.cambiarEstado(pedido, pedido.siguienteEstado);
    }
  }

  /** Cancela un pedido pendiente, tras confirmarlo. */
  cancelar(pedido: Pedido): void {
    if (confirm(`¿Cancelar el pedido con turno #${pedido.numeroTurno}?`)) {
      this.cambiarEstado(pedido, 'CANCELADO');
    }
  }

  /**
   * Pide a la API el cambio de estado y sustituye el pedido en el array por el que devuelve.
   * Así la tarjeta salta de columna sin volver a cargar todo el tablero.
   */
  private cambiarEstado(pedido: Pedido, estado: Estado): void {
    this.cambiando.update((ids) => [...ids, pedido.id]);
    this.errorCambio.set(null);
    this.pedidoService.cambiarEstado(pedido.id, estado).subscribe({
      next: (actualizado) => {
        this.pedidos.update((lista) =>
          lista.map((p) => (p.id === actualizado.id ? actualizado : p)),
        );
        this.cambiando.update((ids) => ids.filter((id) => id !== pedido.id));
      },
      error: (err: HttpErrorResponse) => {
        this.errorCambio.set(`Turno #${pedido.numeroTurno}: ${mensajeDeError(err)}`);
        this.cambiando.update((ids) => ids.filter((id) => id !== pedido.id));
      },
    });
  }

  ngOnInit(): void {
    this.actualizar();
  }

  /** Pide a la API todos los pedidos del día elegido (en una sola página de hasta 100). */
  actualizar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.pedidoService.listar({ fecha: this.fecha() }, 0, 100).subscribe({
      next: (pagina) => {
        this.pedidos.set(pagina.elementos);
        this.ultimaActualizacion.set(new Date());
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(mensajeDeError(err));
        this.cargando.set(false);
      },
    });
  }

  /** Cambia el día del tablero y lo vuelve a cargar. */
  cambiarFecha(fecha: string): void {
    this.fecha.set(fecha || fechaIso());
    this.actualizar();
  }
}
