import { Component, input } from '@angular/core';

/**
 * Mensaje para cuando una lista no tiene elementos (sin productos, sin pedidos…).
 * Lo que se ponga dentro de la etiqueta (por ejemplo un botón) se muestra debajo del texto.
 */
@Component({
  selector: 'app-estado-vacio',
  styleUrl: './estado-vacio.scss',
  templateUrl: './estado-vacio.html',
})
export class EstadoVacio {
  /** Icono de Bootstrap Icons, sin el prefijo "bi-". */
  readonly icono = input('inbox');
  readonly mensaje = input.required<string>();
}
