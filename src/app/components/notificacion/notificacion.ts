import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Mensaje de una notificación: texto y si es de éxito o de error. */
export interface Aviso {
  tipo: 'exito' | 'error';
  texto: string;
}

/**
 * Notificación flotante abajo a la derecha (p. ej. "Añadido al carrito").
 * Solo pinta el aviso que recibe; quien la usa decide cuándo quitarlo.
 */
@Component({
  imports: [RouterLink],
  selector: 'app-notificacion',
  styleUrl: './notificacion.scss',
  template: `
    @if (aviso(); as a) {
      <div class="notificacion slide-in" role="status" [class.error]="a.tipo === 'error'">
        <i
          class="bi"
          [class.bi-check-circle-fill]="a.tipo === 'exito'"
          [class.bi-exclamation-triangle-fill]="a.tipo === 'error'"
        ></i>
        <span>{{ a.texto }}</span>
        @if (a.tipo === 'exito' && conEnlace()) {
          <a routerLink="/carrito" class="ms-2">Ver carrito</a>
        }
      </div>
    }
  `,
})
export class Notificacion {
  readonly aviso = input<Aviso | null>(null);
  /** true para mostrar el enlace al carrito en los avisos de éxito. */
  readonly conEnlace = input(false);
}
