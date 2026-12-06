import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { Categoria } from '../../models/categoria';
import { ProductoRequest } from '../../models/dto/producto-dto';
import { Producto } from '../../models/producto';
import { CategoriaService } from '../../services/categoria-service';
import { ProductoService } from '../../services/producto-service';
import { ALERGENOS } from '../../utils/alergenos';
import { erroresDeCampos, mensajeDeError } from '../../utils/errores';
import { FOTOS } from '../../utils/fotos';
import { validarPrecio } from '../../utils/validaciones';

/**
 * Formulario de producto. La misma página sirve para:
 *  - alta:    /admin/productos/nuevo       → POST /productos (endpoint 3)
 *  - edición: /admin/productos/:id/editar  → GET /productos/{id} + PUT /productos/{id} (endpoints 2 y 4)
 */
@Component({
  imports: [FormsModule, RouterLink, CabeceraPagina],
  selector: 'app-formulario-producto',
  styleUrl: './formulario-producto.scss',
  templateUrl: './formulario-producto.html',
})
export class FormularioProducto implements OnInit {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  private readonly ruta = inject(ActivatedRoute);
  private readonly productoService = inject(ProductoService);
  private readonly categoriaService = inject(CategoriaService);

  /** id del producto si estamos editando; null si es un alta. */
  readonly id = this.ruta.snapshot.paramMap.has('id')
    ? Number(this.ruta.snapshot.paramMap.get('id'))
    : null;
  readonly esEdicion = this.id !== null;

  readonly categorias = signal<Categoria[]>([]);
  /** Los 14 alérgenos de la UE (la API no tiene endpoint para listarlos). */
  readonly alergenos = ALERGENOS;
  readonly cargando = signal(false);
  readonly guardando = signal(false);
  readonly error = signal<string | null>(null);
  /** Errores por campo que devuelva la API (400). */
  readonly erroresCampos = signal<Record<string, string>>({});
  /** Producto que se acaba de guardar bien (para el mensaje de éxito). */
  readonly guardado = signal<Producto | null>(null);

  /** Datos del formulario, con la misma forma que lo que se envía a la API. */
  protected datos: ProductoRequest = FormularioProducto.vacio();

  /** Datos de un producto nuevo, sin rellenar. */
  private static vacio(): ProductoRequest {
    return { nombre: '', descripcion: '', precio: 0, categoriaId: 0, alergenosIds: [] };
  }

  ngOnInit(): void {
    this.cargarCategorias();
  }

  /** Carga las categorías para el desplegable. */
  cargarCategorias(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.categoriaService.listar().subscribe({
      next: (categorias) => {
        this.categorias.set(categorias);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set('No se han podido cargar las categorías: ' + mensajeDeError(err));
        this.cargando.set(false);
      },
    });
  }

  /** Marca o desmarca un alérgeno en la lista de ids. */
  alternarAlergeno(id: number, marcado: boolean): void {
    const ids = this.datos.alergenosIds ?? [];
    this.datos.alergenosIds = marcado ? [...ids, id] : ids.filter((a) => a !== id);
  }

  /** true si el precio escrito es válido (> 0 y como mucho 2 decimales). */
  precioValido(): boolean {
    return validarPrecio(Number(this.datos.precio));
  }

  /**
   * Comprueba los datos en el cliente y, si están bien, los envía a la API.
   * Si la API responde con errores de validación (400), se muestran junto a cada campo.
   */
  guardar(formulario: NgForm): void {
    this.guardado.set(null);
    if (formulario.invalid || !this.precioValido() || !this.datos.categoriaId) {
      formulario.form.markAllAsTouched();
      return;
    }
    const datos: ProductoRequest = {
      ...this.datos,
      nombre: this.datos.nombre.trim(),
      descripcion: this.datos.descripcion?.trim() || undefined,
      precio: Number(this.datos.precio),
    };

    this.guardando.set(true);
    this.error.set(null);
    this.erroresCampos.set({});
    this.productoService.crear(datos).subscribe({
      next: (producto) => {
        this.guardado.set(producto);
        this.guardando.set(false);
        // se deja el formulario limpio para dar de alta otro
        this.datos = FormularioProducto.vacio();
        formulario.resetForm(this.datos);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(mensajeDeError(err));
        this.erroresCampos.set(erroresDeCampos(err));
        this.guardando.set(false);
      },
    });
  }
}
