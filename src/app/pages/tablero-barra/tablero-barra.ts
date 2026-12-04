import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaPedido } from '../../components/tarjeta-pedido/tarjeta-pedido';
import { EstadoPedido } from '../../models/dto/pedido-dto';
import { Pedido } from '../../models/pedido';
import { formatearHora } from '../../utils/fechas';
import { agruparPorEstado, textoEstado } from '../../utils/pedidos';

/**
 * Tablero de barra: los pedidos de hoy en columnas por estado (endpoints 11 y 12).
 * Es la pantalla destacada: en la etapa final se actualizará sola cada pocos segundos.
 */
@Component({
  imports: [RouterLink, TarjetaPedido],
  selector: 'app-tablero-barra',
  styleUrl: './tablero-barra.scss',
  templateUrl: './tablero-barra.html',
})
export class TableroBarra {
  readonly pedidos = signal<Pedido[]>([]);
  readonly ultimaActualizacion = signal<Date | null>(null);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  /** Columnas del tablero: solo los estados en los que hay trabajo que hacer. */
  readonly columnas: EstadoPedido[] = ['PENDIENTE', 'EN_PREPARACION', 'LISTO'];

  /** Pedidos agrupados por estado y ordenados por turno (se recalcula solo al cambiar los pedidos). */
  readonly grupos = computed(() => agruparPorEstado(this.pedidos()));

  protected readonly textoEstado = textoEstado;
  protected readonly formatearHora = formatearHora;

  avanzar(pedido: Pedido): void {
    // siguiente etapa: PedidoService.cambiarEstado(pedido.id, pedido.siguienteEstado)
  }

  cancelar(pedido: Pedido): void {
    // siguiente etapa: PedidoService.cambiarEstado(pedido.id, 'CANCELADO')
  }

  actualizar(): void {
    // siguiente etapa: PedidoService.listar({ fecha: hoy }) y, al final, con un intervalo automático
  }
}
