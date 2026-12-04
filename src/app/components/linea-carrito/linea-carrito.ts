import { Component, input, output } from '@angular/core';
import { Carrito } from '../../models/carrito';
import { LineaCarrito as Linea } from '../../models/linea-carrito';
import { formatearPrecio } from '../../utils/precios';
import { ArteProducto } from '../arte-producto/arte-producto';

/** Fila del carrito: ilustración, producto, cantidad (1–20) e importe, con botones para cambiarla o quitarla. */
@Component({
  imports: [ArteProducto],
  selector: 'app-linea-carrito',
  styleUrl: './linea-carrito.scss',
  templateUrl: './linea-carrito.html',
})
export class LineaCarrito {
  readonly linea = input.required<Linea>();

  /** Avisa de la nueva cantidad de la línea. */
  readonly cambiarCantidad = output<number>();
  /** Avisa de que se quiere quitar la línea del carrito. */
  readonly quitar = output<void>();

  protected readonly maximo = Carrito.MAX_UNIDADES;
  protected readonly formatearPrecio = formatearPrecio;
}
