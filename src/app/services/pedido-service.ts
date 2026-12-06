import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Page } from '../models/dto/page';
import { EstadoPedido, PedidoDTO } from '../models/dto/pedido-dto';
import { Pagina } from '../models/pagina';
import { Pedido } from '../models/pedido';

/** Filtros opcionales de GET /pedidos. */
export interface FiltrosPedidos {
  estado?: EstadoPedido;
  fecha?: string; // yyyy-MM-dd
}

/** Pedidos (endpoints 10 y 11 de la API). */
@Injectable({ providedIn: 'root' })
export class PedidoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/pedidos`;

  /**
   * Una página de pedidos, del más reciente al más antiguo (GET /pedidos).
   * Solo se envían los filtros que tienen valor; la página empieza en 0.
   */
  listar(filtros: FiltrosPedidos = {}, pagina = 0, tamano = 10): Observable<Pagina<Pedido>> {
    let params = new HttpParams()
      .set('page', pagina)
      .set('size', tamano)
      .set('sort', 'fechaHora,desc');
    if (filtros.estado) params = params.set('estado', filtros.estado);
    if (filtros.fecha) params = params.set('fecha', filtros.fecha);
    return this.http
      .get<Page<PedidoDTO>>(this.url, { params })
      .pipe(map((respuesta) => Pagina.desdeDto(respuesta, Pedido.desdeDto)));
  }

  /** Un pedido con sus líneas por su id (GET /pedidos/{id}). */
  obtener(id: number): Observable<Pedido> {
    return this.http.get<PedidoDTO>(`${this.url}/${id}`).pipe(map(Pedido.desdeDto));
  }
}
