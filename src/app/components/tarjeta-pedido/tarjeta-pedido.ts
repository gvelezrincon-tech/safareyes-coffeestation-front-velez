import { Component, computed, input, output } from '@angular/core';
import { Pedido } from '../../models/pedido';
import { formatearEspera, formatearHora } from '../../utils/fechas';
import { textoEstado } from '../../utils/pedidos';
import { formatearPrecio } from '../../utils/precios';

/** Tarjeta de un pedido en el tablero de barra: turno, espera, líneas y botones para avanzar o cancelar. */
@Component({
  selector: 'app-tarjeta-pedido',
  styleUrl: './tarjeta-pedido.scss',
  templateUrl: './tarjeta-pedido.html',
})
export class TarjetaPedido {
  readonly pedido = input.required<Pedido>();

  /** Avisa de que se quiere pasar el pedido a su siguiente estado. */
  readonly avanzar = output<Pedido>();
  /** Avisa de que se quiere cancelar el pedido (solo si está pendiente). */
  readonly cancelar = output<Pedido>();

  /** Texto del botón de avanzar: "Pasar a En preparación"… */
  readonly textoAvanzar = computed(() => {
    const siguiente = this.pedido().siguienteEstado;
    return siguiente ? `Pasar a ${textoEstado(siguiente).toLowerCase()}` : '';
  });

  protected readonly formatearEspera = formatearEspera;
  protected readonly formatearHora = formatearHora;
  protected readonly formatearPrecio = formatearPrecio;
}
