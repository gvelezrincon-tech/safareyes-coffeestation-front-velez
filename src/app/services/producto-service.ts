import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Page } from '../models/dto/page';
import { DisponibilidadRequest } from '../models/dto/disponibilidad-dto';
import { ProductoDTO, ProductoRequest } from '../models/dto/producto-dto';
import { FiltrosCarta } from '../models/filtros-carta';
import { Pagina } from '../models/pagina';
import { Producto } from '../models/producto';

/** Productos de la carta (endpoints 1 a 6 de la API). */
@Injectable({ providedIn: 'root' })
export class ProductoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/productos`;

  /**
   * Una página de la carta con los filtros elegidos (GET /productos).
   * Solo se envían los filtros que tienen valor; la página empieza en 0.
   */
  listar(filtros: FiltrosCarta, pagina = 0, tamano = 9): Observable<Pagina<Producto>> {
    let params = new HttpParams().set('page', pagina).set('size', tamano).set('sort', 'nombre');
    for (const [clave, valor] of Object.entries(filtros)) {
      if (valor !== undefined && valor !== null && valor !== '') {
        params = params.set(clave, valor);
      }
    }
    return this.http
      .get<Page<ProductoDTO>>(this.url, { params })
      .pipe(map((respuesta) => Pagina.desdeDto(respuesta, Producto.desdeDto)));
  }

  /** Un producto por su id (GET /productos/{id}). */
  obtener(id: number): Observable<Producto> {
    return this.http.get<ProductoDTO>(`${this.url}/${id}`).pipe(map(Producto.desdeDto));
  }

  /** Da de alta un producto nuevo (POST /productos). Devuelve el producto creado, ya con su id. */
  crear(datos: ProductoRequest): Observable<Producto> {
    return this.http.post<ProductoDTO>(this.url, datos).pipe(map(Producto.desdeDto));
  }

  /** Cambia todos los datos de un producto (PUT /productos/{id}). */
  actualizar(id: number, datos: ProductoRequest): Observable<Producto> {
    return this.http.put<ProductoDTO>(`${this.url}/${id}`, datos).pipe(map(Producto.desdeDto));
  }

  /** Marca un producto como disponible o agotado (PATCH /productos/{id}/disponibilidad). */
  cambiarDisponibilidad(id: number, disponible: boolean): Observable<Producto> {
    const cuerpo: DisponibilidadRequest = { disponible };
    return this.http
      .patch<ProductoDTO>(`${this.url}/${id}/disponibilidad`, cuerpo)
      .pipe(map(Producto.desdeDto));
  }

  /** Baja lógica: el producto deja de salir en la carta (DELETE /productos/{id}, responde 204). */
  darDeBaja(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
