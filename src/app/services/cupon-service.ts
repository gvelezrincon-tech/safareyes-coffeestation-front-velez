import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cupon } from '../models/cupon';
import {
  CuponDTO,
  CuponRequest,
  ValidarCuponRequest,
  ValidarCuponResponse,
} from '../models/dto/cupon-dto';

/** Cupones de descuento (endpoints 13 y 14 de la API). */
@Injectable({ providedIn: 'root' })
export class CuponService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/cupones`;

  /**
   * Da de alta un cupón (POST /cupones).
   * Devuelve un CuponPorcentaje o un CuponImporteFijo según el tipo que diga la API.
   */
  crear(datos: CuponRequest): Observable<Cupon> {
    return this.http.post<CuponDTO>(this.url, datos).pipe(map(Cupon.desdeDto));
  }

  /** Comprueba si un código vale para un subtotal y cuánto descuenta (POST /cupones/validar). */
  validar(datos: ValidarCuponRequest): Observable<ValidarCuponResponse> {
    return this.http.post<ValidarCuponResponse>(`${this.url}/validar`, datos);
  }
}
