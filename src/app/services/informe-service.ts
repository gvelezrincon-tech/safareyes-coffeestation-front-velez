import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ProductoTopDTO, VentasDiaDTO } from '../models/dto/informe-dto';
import { ProductoTop } from '../models/producto-top';
import { VentasDia } from '../models/ventas-dia';

/** Informes de ventas (endpoints 15 y 16 de la API). Solo cuentan los pedidos entregados. */
@Injectable({ providedIn: 'root' })
export class InformeService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/informes`;

  /** Ventas de un día, con el desglose por horas (GET /informes/ventas-dia?fecha=). */
  ventasDia(fecha: string): Observable<VentasDia> {
    const params = new HttpParams().set('fecha', fecha);
    return this.http
      .get<VentasDiaDTO>(`${this.url}/ventas-dia`, { params })
      .pipe(map(VentasDia.desdeDto));
  }

  /** Ranking de los productos más vendidos entre dos fechas (GET /informes/productos-top). */
  productosTop(desde: string, hasta: string, limite = 5): Observable<ProductoTop[]> {
    const params = new HttpParams().set('desde', desde).set('hasta', hasta).set('limite', limite);
    return this.http
      .get<ProductoTopDTO[]>(`${this.url}/productos-top`, { params })
      .pipe(map((lista) => lista.map(ProductoTop.desdeDto)));
  }
}
