import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArteProducto } from '../../components/arte-producto/arte-producto';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { ListaAlergenos } from '../../components/lista-alergenos/lista-alergenos';
import { Separador } from '../../components/separador/separador';
import { Aviso, Notificacion } from '../../components/notificacion/notificacion';
import { Producto } from '../../models/producto';
import { CarritoService } from '../../services/carrito-service';
import { ProductoService } from '../../services/producto-service';
import { mensajeDeError } from '../../utils/errores';
import { AvisoError } from '../../components/aviso-error/aviso-error';
import { Cargando } from '../../components/cargando/cargando';

/** Detalle de un producto con sus alérgenos (endpoint 2: GET /productos/{id}). */
@Component({
  imports: [
    AvisoError,
    Cargando,
    RouterLink,
    ArteProducto,
    EstadoVacio,
    ListaAlergenos,
    Notificacion,
    Separador,
  ],
  selector: 'app-detalle-producto',
  styleUrl: './detalle-producto.scss',
  templateUrl: './detalle-producto.html',
})
export class DetalleProducto implements OnInit {
  private readonly ruta = inject(ActivatedRoute);
  private readonly productoService = inject(ProductoService);
  private readonly carritoService = inject(CarritoService);

  /** id que llega en la URL: /carta/:id */
  readonly id = Number(this.ruta.snapshot.paramMap.get('id'));
  /** El producto, o null si no existe (404) o todavía no ha llegado. */
  readonly producto = signal<Producto | null>(null);
  readonly cantidad = signal(1);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  /** Aviso flotante tras añadir al carrito. */
  readonly aviso = signal<Aviso | null>(null);
  private temporizador?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.cargar();
  }

  /** Pide el producto a la API. Un 404 no es un error de conexión: se muestra "no está en la carta". */
  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.productoService.obtener(this.id).subscribe({
      next: (producto) => {
        this.producto.set(producto);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.producto.set(null);
        if (err.status !== 404) {
          this.error.set(mensajeDeError(err));
        }
        this.cargando.set(false);
      },
    });
  }

  /** Añade al carrito las unidades elegidas y vuelve a dejar la cantidad en 1. */
  anadirAlCarrito(): void {
    const producto = this.producto();
    if (!producto) {
      return;
    }
    const error = this.carritoService.agregar(producto, this.cantidad());
    if (!error) {
      this.cantidad.set(1);
    }
    clearTimeout(this.temporizador);
    this.aviso.set(
      error
        ? { tipo: 'error', texto: error }
        : { tipo: 'exito', texto: `${producto.nombre} añadido al carrito` },
    );
    this.temporizador = setTimeout(() => this.aviso.set(null), 3000);
  }
}
