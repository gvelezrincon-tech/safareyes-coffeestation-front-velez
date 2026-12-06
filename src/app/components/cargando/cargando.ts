import { Component, input } from '@angular/core';

/** Indicador de carga: spinner con un texto debajo. */
@Component({
  selector: 'app-cargando',
  template: `
    <div class="text-center py-5" role="status">
      <div class="spinner-border"></div>
      <p class="text-suave small mt-3 mb-0">{{ texto() }}</p>
    </div>
  `,
})
export class Cargando {
  readonly texto = input('Cargando…');
}
