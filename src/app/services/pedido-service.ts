import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Page } from '../models/dto/page';
import {
  EstadoPedido,
  EstadoPedidoRequest,
  PedidoDTO,
  PedidoRequest,
} from '../models/dto/pedido-dto';
import { Pagina } from '../models/pagina';
import { Pedido } from '../models/pedido';

/** Filtros opcionales de GET /pedidos. */
export interface FiltrosPedidos {
  estado?: EstadoPedido;
  fecha?: string; // yyyy-MM-dd
}

/** Pedidos (endpoints 9 a 12 de la API). */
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

  /**
   * Crea un pedido con las líneas del carrito (POST /pedidos).
   * La API calcula los importes, aplica el descuento y le da el número de turno.
   */
  crear(datos: PedidoRequest): Observable<Pedido> {
    return this.http.post<PedidoDTO>(this.url, datos).pipe(map(Pedido.desdeDto));
  }

  /**
   * Cambia el estado de un pedido (PATCH /pedidos/{id}/estado).
   * La API responde 422 si el salto no está permitido (RN-08).
   */
  cambiarEstado(id: number, estado: EstadoPedido): Observable<Pedido> {
    const cuerpo: EstadoPedidoRequest = { estado };
    return this.http
      .patch<PedidoDTO>(`${this.url}/${id}/estado`, cuerpo)
      .pipe(map(Pedido.desdeDto));
  }
}
