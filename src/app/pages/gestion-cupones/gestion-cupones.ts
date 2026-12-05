import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { Cupon } from '../../models/cupon';
import { CuponRequest, ValidarCuponResponse } from '../../models/dto/cupon-dto';
import { FOTOS } from '../../utils/fotos';

/**
 * Cupones: formulario de alta (endpoint 13) y comprobador de códigos (endpoint 14).
 * La API no tiene un listado de cupones, así que solo se muestran los creados en esta sesión.
 */
@Component({
  imports: [FormsModule, CabeceraPagina],
  selector: 'app-gestion-cupones',
  styleUrl: './gestion-cupones.scss',
  templateUrl: './gestion-cupones.html',
})
export class GestionCupones {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly creados = signal<Cupon[]>([]);
  readonly resultado = signal<ValidarCuponResponse | null>(null);
  readonly guardando = signal(false);
  readonly error = signal<string | null>(null);
  readonly erroresCampos = signal<Record<string, string>>({});

  /** Datos del formulario de alta, con la misma forma que CuponRequest. */
  protected datos: CuponRequest = {
    codigo: '',
    tipo: 'PORCENTAJE',
    valor: 10,
    fechaInicio: '',
    fechaFin: '',
    maxUsos: 100,
  };

  // comprobador
  protected codigoPrueba = '';
  protected subtotalPrueba = 5;

  crear(): void {
    // siguiente etapa: CuponService.crear(datos) y añadir el cupón creado a "creados"
  }

  comprobar(): void {
    // siguiente etapa: CuponService.validar({ codigo, subtotal })
  }
}
