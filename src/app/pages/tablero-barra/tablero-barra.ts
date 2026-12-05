import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { COLOR_ESTADO, EstadoPedido } from '../../components/estado-pedido/estado-pedido';
import { TarjetaPedido } from '../../components/tarjeta-pedido/tarjeta-pedido';
import { EstadoPedido as Estado } from '../../models/dto/pedido-dto';
import { Pedido } from '../../models/pedido';
import { formatearHora } from '../../utils/fechas';
import { agruparPorEstado } from '../../utils/pedidos';
import { FOTOS } from '../../utils/fotos';

/**
 * Tablero de barra: los pedidos de hoy en columnas por estado (endpoints 11 y 12).
 * Es la pantalla destacada: en la etapa final se actualizará sola cada pocos segundos.
 */
@Component({
  imports: [RouterLink, CabeceraPagina, EstadoPedido, TarjetaPedido],
  selector: 'app-tablero-barra',
  styleUrl: './tablero-barra.scss',
  templateUrl: './tablero-barra.html',
})
export class TableroBarra {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly pedidos = signal<Pedido[]>([]);
  readonly ultimaActualizacion = signal<Date | null>(null);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  /** Columnas del tablero: solo los estados en los que hay trabajo que hacer. */
  readonly columnas: Estado[] = ['PENDIENTE', 'EN_PREPARACION', 'LISTO'];

  /** Pedidos agrupados por estado y ordenados por turno (se recalcula solo al cambiar los pedidos). */
  readonly grupos = computed(() => agruparPorEstado(this.pedidos()));

  protected readonly formatearHora = formatearHora;

  /** Color de la columna de cada estado. */
  color(estado: Estado): string {
    return COLOR_ESTADO[estado];
  }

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
