import { Component, computed, input } from '@angular/core';
import { EstadoPedido as Estado } from '../../models/dto/pedido-dto';
import { textoEstado } from '../../utils/pedidos';

/** Etiqueta de color con el estado de un pedido. */
@Component({
  selector: 'app-estado-pedido',
  styleUrl: './estado-pedido.scss',
  templateUrl: './estado-pedido.html',
})
export class EstadoPedido {
  readonly estado = input.required<Estado>();

  /** Texto que ve el usuario: "En preparación", "Listo para recoger"… */
  readonly texto = computed(() => textoEstado(this.estado()));

  /** Clase de color de Bootstrap según el estado. */
  readonly clase = computed(() => {
    const colores: Record<Estado, string> = {
      PENDIENTE: 'text-bg-secondary',
      EN_PREPARACION: 'text-bg-warning',
      LISTO: 'text-bg-success',
      ENTREGADO: 'text-bg-primary',
      CANCELADO: 'text-bg-danger',
    };
    return colores[this.estado()];
  });
}
