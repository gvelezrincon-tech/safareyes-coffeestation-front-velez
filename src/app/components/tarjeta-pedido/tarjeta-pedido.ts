import { Component, computed, input, output } from '@angular/core';
import { Pedido } from '../../models/pedido';
import { COLOR_ESTADO } from '../estado-pedido/estado-pedido';

/** Texto del botón para pasar al siguiente estado. */
const TEXTO_AVANZAR: Record<string, string> = {
  PENDIENTE: 'Preparar',
  EN_PREPARACION: 'Marcar listo',
  LISTO: 'Entregar',
};

/** Tarjeta de un pedido en el tablero de barra: turno, espera, líneas y botones para avanzar o cancelar. */
@Component({
  selector: 'app-tarjeta-pedido',
  styleUrl: './tarjeta-pedido.scss',
  templateUrl: './tarjeta-pedido.html',
})
export class TarjetaPedido {
  readonly pedido = input.required<Pedido>();
  /** true mientras se espera a la API: desactiva los botones. */
  readonly ocupado = input(false);

  /** Avisa de que se quiere pasar el pedido a su siguiente estado. */
  readonly avanzar = output<Pedido>();
  /** Avisa de que se quiere cancelar el pedido (solo si está pendiente). */
  readonly cancelar = output<Pedido>();

  readonly color = computed(() => COLOR_ESTADO[this.pedido().estado]);
  readonly textoAvanzar = computed(() => TEXTO_AVANZAR[this.pedido().estado] ?? '');
  readonly minutos = computed(() => this.pedido().minutosDesde());
}
