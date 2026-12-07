import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { interval } from 'rxjs';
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
 * Cada cuántos segundos pasa el duende de la barra a mirar si hay pedidos nuevos.
 * Es un duende currante pero no hiperactivo: con 15 s le da tiempo a tomarse un café entre vuelta y vuelta.
 */
const SEGUNDOS_DEL_DUENDE = 15;

/**
 * Tablero de barra: los pedidos del día en columnas por estado (endpoints 11 y 12).
 * Por defecto muestra los de hoy; se puede elegir otro día para consultarlo.
 *
 * Es la pantalla destacada del caso, así que se actualiza sola: un duende (un interval de RxJS)
 * vuelve a pedir los pedidos a la API cada SEGUNDOS_DEL_DUENDE segundos, sin recargar la página.
 */
@Component({
  imports: [FormsModule, RouterLink, AvisoError, CabeceraPagina, EstadoPedido, TarjetaPedido],
  selector: 'app-tablero-barra',
  styleUrl: './tablero-barra.scss',
  templateUrl: './tablero-barra.html',
})
export class TableroBarra implements OnInit {
  private readonly pedidoService = inject(PedidoService);
  private readonly destroyRef = inject(DestroyRef);

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  /** Día que se muestra (yyyy-MM-dd); empieza en hoy. */
  readonly fecha = signal(fechaIso());
  readonly pedidos = signal<Pedido[]>([]);
  readonly ultimaActualizacion = signal<Date | null>(null);
  /** Segundos que le quedan al duende para su próxima vuelta (se ve en la cabecera). */
  readonly segundosParaElDuende = signal(SEGUNDOS_DEL_DUENDE);
  protected readonly segundosDelDuende = SEGUNDOS_DEL_DUENDE;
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
    this.despertarAlDuende();
  }

  /**
   * Pone al duende a trabajar: un interval que hace tic cada segundo y va descontando.
   * Cuando la cuenta llega a 0, el duende recarga el tablero y vuelve a empezar.
   * takeUntilDestroyed lo manda a dormir al salir de la página (si no, seguiría pidiendo
   * pedidos aunque ya nadie mire el tablero, y eso no se le hace a un duende).
   */
  private despertarAlDuende(): void {
    interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        const quedan = this.segundosParaElDuende() - 1;
        if (quedan > 0) {
          this.segundosParaElDuende.set(quedan);
          return;
        }
        this.vueltaDelDuende();
      });
  }

  /**
   * Una vuelta del duende. Se salta la vuelta (y espera a la siguiente) si:
   *  - la pestaña está escondida: si nadie mira, el duende descansa y no gasta peticiones;
   *  - ya hay una carga en marcha o un barista está cambiando el estado de un pedido,
   *    para no pisarle el cambio a medias.
   */
  private vueltaDelDuende(): void {
    if (document.hidden || this.cargando() || this.cambiando().length > 0) {
      this.segundosParaElDuende.set(SEGUNDOS_DEL_DUENDE);
      return;
    }
    this.actualizar();
  }

  /** Pide a la API todos los pedidos del día elegido (en una sola página de hasta 100). */
  actualizar(): void {
    // al actualizar (a mano o por el duende) la cuenta atrás vuelve a empezar
    this.segundosParaElDuende.set(SEGUNDOS_DEL_DUENDE);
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
