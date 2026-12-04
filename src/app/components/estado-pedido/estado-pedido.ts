import { Component, computed, input } from '@angular/core';
import { EstadoPedido as Estado } from '../../models/dto/pedido-dto';
import { textoEstado } from '../../utils/pedidos';

/** Color de cada estado de pedido (los mismos que en el tablero de barra). */
export const COLOR_ESTADO: Record<Estado, string> = {
  PENDIENTE: '#f2a541',
  EN_PREPARACION: '#3fc1c9',
  LISTO: '#6bd68a',
  ENTREGADO: '#9aa89f',
  CANCELADO: '#e8767f',
};

/** Etiqueta de color con el estado de un pedido; brilla mientras el pedido sigue en marcha. */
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
  /** Los pedidos terminados no brillan. */
  readonly brillo = computed(() =>
    this.estado() === 'ENTREGADO' || this.estado() === 'CANCELADO'
      ? 'none'
      : `0 0 14px -4px ${this.color()}`,
  );
}
