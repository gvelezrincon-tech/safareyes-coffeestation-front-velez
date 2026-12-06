import { Component, input, output } from '@angular/core';

/** Aviso de error de una petición a la API, con un botón para volver a intentarlo. */
@Component({
  selector: 'app-aviso-error',
  templateUrl: './aviso-error.html',
})
export class AvisoError {
  readonly mensaje = input.required<string>();
  /** Se emite al pulsar "Reintentar". */
  readonly reintentar = output<void>();
}
