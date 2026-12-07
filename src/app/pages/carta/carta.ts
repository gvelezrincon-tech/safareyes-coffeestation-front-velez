import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Aviso, Notificacion } from '../../components/notificacion/notificacion';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { FiltrosCarta } from '../../components/filtros-carta/filtros-carta';
import { Paginador } from '../../components/paginador/paginador';
import { TarjetaProducto } from '../../components/tarjeta-producto/tarjeta-producto';
import { Categoria } from '../../models/categoria';
import { FiltrosCarta as Filtros } from '../../models/filtros-carta';
import { Producto } from '../../models/producto';
import { CarritoService } from '../../services/carrito-service';
import { CategoriaService } from '../../services/categoria-service';
import { ProductoService } from '../../services/producto-service';
import { ALERGENOS } from '../../utils/alergenos';
import { mensajeDeError } from '../../utils/errores';
import { FOTOS } from '../../utils/fotos';
import { AvisoError } from '../../components/aviso-error/aviso-error';
import { Cargando } from '../../components/cargando/cargando';

/** Carta con filtros y paginación (endpoints 1 y 7). */
@Component({
  imports: [
    AvisoError,
    Cargando,
    CabeceraPagina,
    FiltrosCarta,
    TarjetaProducto,
    Paginador,
    EstadoVacio,
    Notificacion,
  ],
  selector: 'app-carta',
  styleUrl: './carta.scss',
  templateUrl: './carta.html',
})
export class Carta implements OnInit {
  private readonly productoService = inject(ProductoService);
  private readonly categoriaService = inject(CategoriaService);
  private readonly carritoService = inject(CarritoService);

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly productos = signal<Producto[]>([]);
  readonly categorias = signal<Categoria[]>([]);
  readonly alergenos = ALERGENOS;
  readonly filtros = signal<Filtros>({});
  readonly pagina = signal(0);
  readonly totalPaginas = signal(0);
  readonly totalProductos = signal(0);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  /** Aviso flotante tras añadir algo al carrito. */
  readonly aviso = signal<Aviso | null>(null);
  private temporizador?: ReturnType<typeof setTimeout>;

  /** Petición en curso: si cambian los filtros antes de que responda, se cancela. */
  private peticion?: Subscription;

  ngOnInit(): void {
    this.categoriaService.listar().subscribe({
      next: (categorias) => this.categorias.set(categorias),
      // sin categorías la carta sigue funcionando: solo falta ese filtro
      error: () => this.categorias.set([]),
    });
    this.cargar();
  }

  /** Pide a la API la página actual con los filtros actuales. */
  cargar(): void {
    this.peticion?.unsubscribe();
    this.cargando.set(true);
    this.error.set(null);
    this.peticion = this.productoService.listar(this.filtros(), this.pagina()).subscribe({
      next: (pagina) => {
        this.productos.set(pagina.elementos);
        this.totalPaginas.set(pagina.totalPaginas);
        this.totalProductos.set(pagina.totalElementos);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.productos.set([]);
        this.error.set(mensajeDeError(err));
        this.cargando.set(false);
      },
    });
  }

  /** Guarda los filtros elegidos y vuelve a la primera página. */
  aplicarFiltros(filtros: Filtros): void {
    this.filtros.set(filtros);
    this.pagina.set(0);
    this.cargar();
  }

  cambiarPagina(pagina: number): void {
    this.pagina.set(pagina);
    this.cargar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /** Añade una unidad del producto al carrito y avisa (o explica por qué no se ha podido). */
  anadirAlCarrito(producto: Producto): void {
    const error = this.carritoService.agregar(producto);
    this.mostrarAviso(
      error
        ? { tipo: 'error', texto: error }
        : { tipo: 'exito', texto: `${producto.nombre} añadido al carrito` },
    );
  }

  /** Muestra el aviso unos segundos y lo quita solo. */
  private mostrarAviso(aviso: Aviso): void {
    clearTimeout(this.temporizador);
    this.aviso.set(aviso);
    this.temporizador = setTimeout(() => this.aviso.set(null), 3000);
  }
}
