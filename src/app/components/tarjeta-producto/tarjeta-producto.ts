import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { ArteProducto } from '../arte-producto/arte-producto';
import { ListaAlergenos } from '../lista-alergenos/lista-alergenos';

/** Tarjeta de un producto de la carta: ilustración, nombre, precio, alérgenos y botón para añadirlo. */
@Component({
  imports: [RouterLink, ArteProducto, ListaAlergenos],
  selector: 'app-tarjeta-producto',
  styleUrl: './tarjeta-producto.scss',
  templateUrl: './tarjeta-producto.html',
})
export class TarjetaProducto {
  readonly producto = input.required<Producto>();

  /** Avisa a la página de que el usuario quiere añadir el producto al carrito. */
  readonly anadir = output<Producto>();
}
