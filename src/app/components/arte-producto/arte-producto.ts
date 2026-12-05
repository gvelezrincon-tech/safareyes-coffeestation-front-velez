import { Component, computed, input } from '@angular/core';
import { fotoProducto } from '../../utils/fotos';
import { Hoja } from '../hoja/hoja';

/**
 * Foto de un producto (la API no tiene imágenes): una foto de su categoría
 * con un velo cálido y la hoja del diseño por encima.
 */
@Component({
  imports: [Hoja],
  selector: 'app-arte-producto',
  styleUrl: './arte-producto.scss',
  templateUrl: './arte-producto.html',
})
export class ArteProducto {
  readonly id = input.required<number>();
  readonly categoria = input.required<string>();
  /** Ancho en píxeles que se pide a Unsplash (más pequeño = carga antes). */
  readonly ancho = input(600);

  readonly url = computed(() => fotoProducto(this.id(), this.categoria(), this.ancho()));
}
