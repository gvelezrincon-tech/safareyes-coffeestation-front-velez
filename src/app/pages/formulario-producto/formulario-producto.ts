import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { Categoria } from '../../models/categoria';
import { ProductoRequest } from '../../models/dto/producto-dto';
import { OpcionAlergeno } from '../../models/filtros-carta';
import { FOTOS } from '../../utils/fotos';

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
export class FormularioProducto {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  private readonly ruta = inject(ActivatedRoute);

  /** id del producto si estamos editando; null si es un alta. */
  readonly id = this.ruta.snapshot.paramMap.has('id')
    ? Number(this.ruta.snapshot.paramMap.get('id'))
    : null;
  readonly esEdicion = this.id !== null;

  readonly categorias = signal<Categoria[]>([]);
  readonly alergenos = signal<OpcionAlergeno[]>([]);
  readonly guardando = signal(false);
  readonly error = signal<string | null>(null);
  /** Errores por campo que devuelva la API (400). */
  readonly erroresCampos = signal<Record<string, string>>({});

  /** Datos del formulario, con la misma forma que lo que se envía a la API. */
  protected datos: ProductoRequest = {
    nombre: '',
    descripcion: '',
    precio: 0,
    categoriaId: 0,
    alergenosIds: [],
  };

  /** Marca o desmarca un alérgeno en la lista de ids. */
  alternarAlergeno(id: number, marcado: boolean): void {
    const ids = this.datos.alergenosIds ?? [];
    this.datos.alergenosIds = marcado ? [...ids, id] : ids.filter((a) => a !== id);
  }

  guardar(): void {
    // siguiente etapa: ProductoService.crear(datos) o ProductoService.actualizar(id, datos)
  }
}
