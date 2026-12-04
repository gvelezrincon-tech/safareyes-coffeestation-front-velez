import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArteProducto } from '../../components/arte-producto/arte-producto';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { ListaAlergenos } from '../../components/lista-alergenos/lista-alergenos';
import { Separador } from '../../components/separador/separador';
import { Producto } from '../../models/producto';

/** Detalle de un producto con sus alérgenos (endpoint 2: GET /productos/{id}). */
@Component({
  imports: [RouterLink, ArteProducto, EstadoVacio, ListaAlergenos, Separador],
  selector: 'app-detalle-producto',
  styleUrl: './detalle-producto.scss',
  templateUrl: './detalle-producto.html',
})
export class DetalleProducto {
  private readonly ruta = inject(ActivatedRoute);

  /** id que llega en la URL: /carta/:id */
  readonly id = Number(this.ruta.snapshot.paramMap.get('id'));
  readonly producto = signal<Producto | null>(null);
  readonly cantidad = signal(1);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  anadirAlCarrito(): void {
    // siguiente etapa: CarritoService.agregar(producto, cantidad)
  }
}
