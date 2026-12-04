import { Component, input } from '@angular/core';
import { Separador } from '../separador/separador';

/**
 * Cabecera de cada página: antetítulo pequeño, título grande con la letra serif,
 * subtítulo opcional y el separador dorado. Lo que se ponga dentro (botones) sale a la derecha.
 */
@Component({
  imports: [Separador],
  selector: 'app-cabecera-pagina',
  styleUrl: './cabecera-pagina.scss',
  templateUrl: './cabecera-pagina.html',
})
export class CabeceraPagina {
  readonly titulo = input.required<string>();
  readonly antetitulo = input<string>();
  readonly subtitulo = input<string>();
}
