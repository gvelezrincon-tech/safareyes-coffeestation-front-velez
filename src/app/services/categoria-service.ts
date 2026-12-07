import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { DisponibilidadRequest } from '../models/dto/disponibilidad-dto';
import { CategoriaDTO } from '../models/dto/categoria-dto';
import { Categoria } from '../models/categoria';

/** Categorías de la carta (endpoints 7 y 8 de la API). */
@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/categorias`;

  /** Todas las categorías con su disponibilidad y nº de productos activos (GET /categorias). */
  listar(): Observable<Categoria[]> {
    return this.http
      .get<CategoriaDTO[]>(this.url)
      .pipe(map((lista) => lista.map(Categoria.desdeDto)));
  }

  /**
   * Agota o repone una categoría entera (PATCH /categorias/{id}/disponibilidad).
   * Al agotarla, la API marca también como agotados todos sus productos.
   */
  cambiarDisponibilidad(id: number, disponible: boolean): Observable<Categoria> {
    const cuerpo: DisponibilidadRequest = { disponible };
    return this.http
      .patch<CategoriaDTO>(`${this.url}/${id}/disponibilidad`, cuerpo)
      .pipe(map(Categoria.desdeDto));
  }
}
