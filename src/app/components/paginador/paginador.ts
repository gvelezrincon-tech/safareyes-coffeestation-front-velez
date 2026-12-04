import { Component, computed, input, output } from '@angular/core';

/**
 * Paginador para los listados paginados de la API.
 * Recibe la página actual (empieza en 0) y el total, y avisa de la página que se quiere ver.
 */
@Component({
  selector: 'app-paginador',
  styleUrl: './paginador.scss',
  templateUrl: './paginador.html',
})
export class Paginador {
  readonly numero = input.required<number>(); // página actual, empieza en 0
  readonly totalPaginas = input.required<number>();

  /** Emite el número de la página que se quiere ver (empezando en 0). */
  readonly cambiar = output<number>();

  /** Números de página para pintar los botones: [0, 1, 2…]. */
  readonly paginas = computed(() => Array.from({ length: this.totalPaginas() }, (_, i) => i));

  ir(pagina: number): void {
    if (pagina >= 0 && pagina < this.totalPaginas() && pagina !== this.numero()) {
      this.cambiar.emit(pagina);
    }
  }
}
