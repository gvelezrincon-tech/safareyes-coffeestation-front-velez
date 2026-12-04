import { Component, input } from '@angular/core';
import { Hoja } from '../hoja/hoja';

/**
 * Mensaje para cuando una lista no tiene elementos (sin productos, sin pedidos…).
 * Lo que se ponga dentro de la etiqueta (por ejemplo un botón) se muestra debajo del texto.
 */
@Component({
  imports: [Hoja],
  selector: 'app-estado-vacio',
  styleUrl: './estado-vacio.scss',
  templateUrl: './estado-vacio.html',
})
export class EstadoVacio {
  readonly mensaje = input.required<string>();
  readonly pista = input<string>();
  /** false para usarlo dentro de otra tarjeta sin el fondo de cristal. */
  readonly conTarjeta = input(true);
}
