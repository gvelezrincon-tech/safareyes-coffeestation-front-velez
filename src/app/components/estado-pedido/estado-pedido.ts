import { Component, computed, input } from '@angular/core';
import { EstadoPedido as Estado } from '../../models/dto/pedido-dto';
import { textoEstado } from '../../utils/pedidos';

/** Color de cada estado de pedido (los mismos que en el tablero de barra). */
export const COLOR_ESTADO: Record<Estado, string> = {
  PENDIENTE: '#e0901f',
  EN_PREPARACION: '#1f8f96',
  LISTO: '#2f9e55',
  ENTREGADO: '#6f7d74',
  CANCELADO: '#c94a55',
};

/** Etiqueta de color con el estado de un pedido. */
@Component({
  selector: 'app-estado-pedido',
  styleUrl: './estado-pedido.scss',
  templateUrl: './estado-pedido.html',
})
export class EstadoPedido {
  readonly estado = input.required<Estado>();
  /** Versión más grande (seguimiento del pedido, columnas del tablero). */
  readonly grande = input(false);

  /** Texto que ve el usuario: "En preparación", "Listo para recoger"… */
  readonly texto = computed(() => textoEstado(this.estado()));
  readonly color = computed(() => COLOR_ESTADO[this.estado()]);
}
